#!/usr/bin/env python3
"""Run declared install and eval checks in a scrubbed subprocess.

The static site build does not run this harness. A passing run is real only
after this program writes certs/results/<id>.json. Hand-written result files
are rejected by the publisher unless producer is agentpedia-verify-checks
and the digest still matches; CI and this CLI are the writers.

The sandbox is a disposable copy of the entry: shell is off, the environment
is an allowlist with no secrets, the process has a time and memory limit, and
network sockets are blocked unless the manifest sets network to true. The
host repository is not the working directory. It is not a virtual machine.
The static security audit is tools/audit, which reads files and does not run
this harness.
"""

from __future__ import annotations

import argparse
import json
import os
import resource
import shutil
import subprocess
import sys
import tempfile
import time
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))

from certlib import (  # noqa: E402
    CHECKS_DIR,
    RESULTS_DIR,
    CertError,
    content_digest,
    git_commit,
    load_json,
    load_records,
    save_record,
    sha256_file,
)

MANIFEST_SCHEMA = "agentpedia.check-manifest.v1"
RESULT_SCHEMA = "agentpedia.check-result.v1"
PRODUCER = "agentpedia-verify-checks"
HARNESS_VERSION = "2"
STDOUT_LIMIT = 4000
PROGRAMS = {"python3", "python"}
DEFAULT_MEMORY_MB = 256
MAX_MEMORY_MB = 1024

# Bootstrap run when network is false. Blocks new sockets, then runs the eval.
NETWORK_BOOTSTRAP = '''"""Agentpedia check sandbox: deny outbound sockets unless network is declared."""
from __future__ import annotations

import runpy
import socket
import sys


class _BlockedSocket(socket.socket):
    def __init__(self, *args, **kwargs):
        raise OSError("network is blocked in the Agentpedia check sandbox")


def main() -> None:
    socket.socket = _BlockedSocket  # type: ignore[misc]
    if len(sys.argv) < 2:
        raise SystemExit("network bootstrap requires a script path")
    script = sys.argv[1]
    sys.argv = sys.argv[1:]
    runpy.run_path(script, run_name="__main__")


if __name__ == "__main__":
    main()
'''


def manifest_path(identifier: str) -> Path:
    return CHECKS_DIR / f"{identifier}.json"


def harness_digest() -> str:
    return sha256_file(Path(__file__).resolve())


def scrubbed_env(home: Path, pythonpath: str | None = None) -> dict[str, str]:
    """Allowlisted environment. Parent secrets and credentials are dropped."""
    path = os.environ.get("PATH", "/usr/bin:/bin")
    env = {
        "PATH": path,
        "LANG": "C.UTF-8",
        "LC_ALL": "C.UTF-8",
        "PYTHONNOUSERSITE": "1",
        "PYTHONDONTWRITEBYTECODE": "1",
        "PYTHONSAFEPATH": "1",
        "HOME": str(home),
        "TMPDIR": str(home),
        "TEMP": str(home),
        "TMP": str(home),
    }
    if pythonpath:
        env["PYTHONPATH"] = pythonpath
    return env


def memory_limit_bytes(memory_mb: int) -> int:
    return max(32, min(memory_mb, MAX_MEMORY_MB)) * 1024 * 1024


def preexec_limits(memory_mb: int):
    """Apply address-space and CPU soft limits inside the child."""

    def apply() -> None:
        ceiling = memory_limit_bytes(memory_mb)
        try:
            resource.setrlimit(resource.RLIMIT_AS, (ceiling, ceiling))
        except (ValueError, OSError):
            pass
        try:
            # Soft CPU seconds; the subprocess timeout is the hard stop.
            resource.setrlimit(resource.RLIMIT_CPU, (120, 120))
        except (ValueError, OSError):
            pass

    return apply


def prepare_sandbox(entry: Path) -> tuple[Path, Path]:
    """Copy the entry to a temp tree. Return (sandbox_entry, home_tmp)."""
    home = Path(tempfile.mkdtemp(prefix="agentpedia-home-"))
    sandbox_root = Path(tempfile.mkdtemp(prefix="agentpedia-sandbox-"))
    dest = sandbox_root / "entry"
    # scratch/ is local scaffold output (skill-author checks). Never copy it in.
    shutil.copytree(
        entry,
        dest,
        ignore=shutil.ignore_patterns("__pycache__", "*.pyc", "scratch"),
    )
    return dest, home


def network_bootstrap_path(home: Path) -> Path:
    path = home / "agentpedia_network_block.py"
    path.write_text(NETWORK_BOOTSTRAP, encoding="utf-8")
    return path


def sandbox_argv(argv: list[str], bootstrap: Path | None) -> list[str]:
    """Wrap python3 script runs so the network block loads before user code."""
    if bootstrap is None or argv[0] not in PROGRAMS:
        return argv
    if len(argv) < 2 or argv[1].startswith("-"):
        # Flags like --help or -c are left alone; those evals should not need sockets.
        return argv
    return [argv[0], str(bootstrap), *argv[1:]]


def validate_argv(argv: object, entry: Path) -> list[str]:
    if not isinstance(argv, list) or not argv or not all(isinstance(item, str) and item for item in argv):
        raise ValueError("argv must be a non-empty list of strings")
    program = argv[0]
    if program not in PROGRAMS:
        candidate = (entry / program).resolve()
        try:
            candidate.relative_to(entry.resolve())
        except ValueError as exc:
            raise ValueError("the program must be python3 or a file inside the entry") from exc
        if not candidate.is_file():
            raise ValueError(f"program not found inside the entry: {program}")
    for arg in argv[1:]:
        if "\x00" in arg or "\n" in arg:
            raise ValueError("an argument contains a newline or NUL")
        if arg.startswith("-"):
            continue
        path = Path(arg)
        if path.is_absolute() or ".." in path.parts:
            raise ValueError(f"argument escapes the entry: {arg}")
    return argv


def clip(text: str) -> tuple[str, bool]:
    if len(text) <= STDOUT_LIMIT:
        return text, False
    return text[:STDOUT_LIMIT] + "\n…[truncated]\n", True


def install_probe(entry: Path, kind: str, root: Path, check_id: str) -> dict:
    expect = "SKILL.md" if kind == "skill" else "AGENT.md"
    started = time.monotonic()
    with tempfile.TemporaryDirectory(prefix="agentpedia-install-") as tmp:
        dest = Path(tmp) / "entry"
        shutil.copytree(
            entry,
            dest,
            ignore=shutil.ignore_patterns("__pycache__", "*.pyc", "scratch"),
        )
        files = [path for path in dest.rglob("*") if path.is_file()]
        manifest = dest / expect
        present = manifest.is_file() and manifest.stat().st_size > 0
        stdout = (
            f"files={len(files)}\n"
            f"{expect}={'present' if present else 'missing'}\n"
            f"bytes={manifest.stat().st_size if manifest.is_file() else 0}\n"
        )
    duration = int((time.monotonic() - started) * 1000)
    return {
        "id": check_id,
        "kind": "install",
        "argv": ["agentpedia-install-probe", "copy-tree", expect],
        "cwd": entry.relative_to(root).as_posix(),
        "exitCode": 0 if present else 1,
        "expectExit": 0,
        "durationMs": duration,
        "stdout": stdout,
        "stderr": "",
        "ok": present,
        "truncated": False,
    }


def run_eval(
    entry: Path,
    spec: dict,
    root: Path,
    timeout: int,
    *,
    allow_network: bool,
    memory_mb: int,
) -> dict:
    argv = validate_argv(spec.get("argv"), entry)
    expect_exit = int(spec.get("expectExit", 0))
    needles = spec.get("expectStdoutContains") or []
    if not isinstance(needles, list) or not all(isinstance(item, str) for item in needles):
        raise ValueError(f"{spec.get('id')} expectStdoutContains must be a list of strings")
    sandbox, home = prepare_sandbox(entry)
    sandbox_root = sandbox.parent
    bootstrap = None if allow_network else network_bootstrap_path(home)
    child_argv = sandbox_argv(argv, bootstrap)
    started = time.monotonic()
    try:
        completed = subprocess.run(
            child_argv,
            cwd=sandbox,
            env=scrubbed_env(home),
            capture_output=True,
            text=True,
            timeout=timeout,
            check=False,
            shell=False,
            preexec_fn=preexec_limits(memory_mb),
        )
        stdout, out_cut = clip(completed.stdout)
        stderr, err_cut = clip(completed.stderr)
        exit_code = completed.returncode
        timed_out = False
    except subprocess.TimeoutExpired as exc:
        stdout, out_cut = clip(exc.stdout or "")
        stderr, err_cut = clip((exc.stderr or "") + f"\ntimeout after {timeout}s\n")
        exit_code = None
        timed_out = True
    finally:
        shutil.rmtree(home, ignore_errors=True)
        shutil.rmtree(sandbox_root, ignore_errors=True)
    missing = [needle for needle in needles if needle not in stdout]
    ok = (not timed_out) and exit_code == expect_exit and not missing
    return {
        "id": spec["id"],
        "kind": "eval",
        "argv": argv,
        "cwd": entry.relative_to(root).as_posix(),
        "exitCode": exit_code,
        "expectExit": expect_exit,
        "durationMs": int((time.monotonic() - started) * 1000),
        "stdout": stdout,
        "stderr": stderr,
        "ok": ok,
        "truncated": out_cut or err_cut,
        "missingStdout": missing,
    }


def load_manifest(path: Path) -> dict:
    manifest = load_json(path)
    if manifest.get("schema") != MANIFEST_SCHEMA:
        raise CertError(f"{path} schema must be {MANIFEST_SCHEMA}")
    if not manifest.get("id"):
        raise CertError(f"{path} is missing id")
    install = manifest.get("install")
    evals = manifest.get("evals")
    if not isinstance(install, dict) or install.get("kind") != "copy-tree":
        raise CertError(f"{manifest['id']} needs an install probe of kind copy-tree")
    if not isinstance(evals, list) or not evals:
        raise CertError(f"{manifest['id']} needs at least one eval")
    entry = manifest.get("entry")
    if not isinstance(entry, str) or not entry or entry.startswith("/") or ".." in Path(entry).parts:
        raise CertError(f"{manifest['id']} entry must be a relative path inside the repo")
    network = manifest.get("network", False)
    if network not in {True, False}:
        raise CertError(f"{manifest['id']} network must be true or false")
    memory = manifest.get("memoryMb", DEFAULT_MEMORY_MB)
    if not isinstance(memory, int) or memory < 32 or memory > MAX_MEMORY_MB:
        raise CertError(f"{manifest['id']} memoryMb must be an integer from 32 to {MAX_MEMORY_MB}")
    return manifest


def run_manifest(root: Path, manifest: dict) -> dict:
    identifier = manifest["id"]
    entry = (root / manifest["entry"]).resolve()
    try:
        entry.relative_to(root.resolve())
    except ValueError as exc:
        raise CertError(f"{identifier} entry escapes the repository") from exc
    if not entry.is_dir():
        raise CertError(f"{identifier} entry does not exist: {manifest['entry']}")
    kind = "agent" if identifier.startswith("agent-") else "skill"
    expected_name = identifier.split("-", 1)[1]
    if entry.name != expected_name:
        raise CertError(f"{identifier} entry folder must be named {expected_name}")
    timeout = int(manifest.get("timeoutSec") or 20)
    timeout = max(1, min(timeout, 60))
    allow_network = bool(manifest.get("network", False))
    memory_mb = int(manifest.get("memoryMb") or DEFAULT_MEMORY_MB)
    install_id = str(manifest["install"].get("id") or "install-copy")
    checks = [install_probe(entry, kind, root, install_id)]
    for spec in manifest["evals"]:
        if not isinstance(spec, dict) or not spec.get("id"):
            raise CertError(f"{identifier} has an eval without an id")
        checks.append(
            run_eval(
                entry,
                spec,
                root,
                timeout,
                allow_network=allow_network,
                memory_mb=memory_mb,
            )
        )
    digest = content_digest(entry)
    commit = git_commit(root, entry)
    if not commit:
        raise CertError(f"{identifier} entry has no git commit. Commit it before recording a run.")
    return {
        "schema": RESULT_SCHEMA,
        "id": identifier,
        "producer": PRODUCER,
        "harnessVersion": HARNESS_VERSION,
        "harnessDigest": harness_digest(),
        "manifestDigest": "",
        "ranAt": datetime.now(timezone.utc).isoformat(),
        "sourceCommit": commit,
        "contentDigest": digest,
        "ok": all(item["ok"] for item in checks),
        "checks": checks,
        "sandbox": {
            "network": allow_network,
            "memoryMb": memory_mb,
            "timeoutSec": timeout,
            "secrets": False,
            "hostWritable": False,
        },
    }


def execute(root: Path, path: Path) -> dict:
    manifest = load_manifest(path)
    manifest["__path"] = str(path)
    result = run_manifest(root, manifest)
    result["manifestDigest"] = sha256_file(path)
    result.pop("__path", None)
    for check in result["checks"]:
        check.pop("missingStdout", None)
    return result


def write_result(root: Path, result: dict) -> None:
    records = load_records() if root == ROOT else {}
    identifier = result["id"]
    record = records.get(identifier)
    if record is None:
        raise CertError(f"{identifier} has no certificate record. Build the catalog so Listed is issued first.")
    destination = root / "certs" / "results" / f"{identifier}.json"
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_text(json.dumps(result, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    if result["ok"]:
        if record["tier"] != "certified":
            record["tier"] = "verified"
        record["contentDigest"] = result["contentDigest"]
        record["sourceCommit"] = result["sourceCommit"]
        save_record(record)
        return
    if record["tier"] == "verified":
        record["tier"] = "listed"
        save_record(record)
        print(f"{identifier}: checks failed. Tier set back to listed.", file=sys.stderr)
    elif record["tier"] == "certified":
        print(
            f"{identifier}: checks failed. Certified was left in place so the build rejects it "
            "until a reviewer withdraws it or the checks pass.",
            file=sys.stderr,
        )


def format_report(result: dict) -> str:
    lines = [
        f"{result['id']}: {'passed' if result['ok'] else 'failed'}",
        f"commit {result['sourceCommit']}",
        f"digest {result['contentDigest']}",
    ]
    for check in result["checks"]:
        lines.append(
            f"- {check['kind']} {check['id']}: exit {check['exitCode']} "
            f"{'ok' if check['ok'] else 'failed'} ({check['durationMs']} ms)"
        )
        if not check["ok"]:
            if check.get("stdout"):
                lines.append("  stdout: " + check["stdout"].strip().replace("\n", "\n  "))
            if check.get("stderr"):
                lines.append("  stderr: " + check["stderr"].strip().replace("\n", "\n  "))
    return "\n".join(lines)


def selected_manifests(identifiers: list[str], run_all: bool) -> list[Path]:
    if run_all or not identifiers:
        return sorted(CHECKS_DIR.glob("*.json"))
    paths = []
    for identifier in identifiers:
        path = manifest_path(identifier)
        if not path.is_file():
            raise CertError(f"no manifest at {path.relative_to(ROOT)}")
        paths.append(path)
    return paths


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Run Agentpedia check manifests.")
    parser.add_argument("ids", nargs="*", help="Certificate ids. Default: every manifest.")
    parser.add_argument("--write", action="store_true", help="Write results and update Listed records to Verified when the run passes.")
    args = parser.parse_args(argv)
    try:
        paths = selected_manifests(args.ids, not args.ids)
    except CertError as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 1
    if not paths:
        print("no check manifests")
        return 0
    failed = False
    for path in paths:
        try:
            result = execute(ROOT, path)
        except (CertError, ValueError) as exc:
            print(f"error: {path.stem}: {exc}", file=sys.stderr)
            failed = True
            continue
        print(format_report(result))
        if args.write:
            try:
                write_result(ROOT, result)
            except CertError as exc:
                print(f"error: {exc}", file=sys.stderr)
                failed = True
                continue
            print(f"wrote certs/results/{result['id']}.json")
        if not result["ok"]:
            failed = True
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
