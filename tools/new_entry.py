#!/usr/bin/env python3
"""Add one skill or agent dated today, lint it, and refresh the catalog.

Examples
--------
python3 tools/new_entry.py skill \\
  --category dev-tools \\
  --name retry-notes \\
  --description "Writes a retry policy from a handler. Use when the user asks how a call should retry." \\
  --tags retries, http

python3 tools/new_entry.py agent \\
  --name release-captain \\
  --description "Prepares a release note and a changelog from the branch. Use when the user wants a release workflow." \\
  --skills changelog-from-commits, release-notes-editor
"""

from __future__ import annotations

import argparse
import json
import os
import re
import subprocess
import sys
import textwrap
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools" / "skill-lint"))

from skill_lint.rules import NAME_RE, UNCLEAR_NAMES  # noqa: E402
from skill_lint.shelf_case import shelf_label_error  # noqa: E402

TODAY = date.today().isoformat()


def fail(message: str) -> None:
    print(f"error: {message}", file=sys.stderr)
    raise SystemExit(1)


def credit_lines(args: argparse.Namespace, indent: str = "  ") -> list[str]:
    source = getattr(args, "entry_source", "") or ""
    if not source:
        return []
    author = str(getattr(args, "entry_author", "") or "").replace('"', "'")
    url = str(getattr(args, "entry_author_url", "") or "")
    kind = getattr(args, "entry_author_kind", "person")
    if kind not in {"person", "organization"}:
        kind = "person"
    return [
        f"{indent}source: {source}",
        f'{indent}author: "{author}"',
        f'{indent}authorUrl: "{url}"',
        f"{indent}authorKind: {kind}",
        f"{indent}curator: Brandon",
    ]


def submitter_identity(args: argparse.Namespace) -> tuple[str, str, str]:
    """Name, profile URL, and person or organization. Never invent a personal name."""
    if args.author:
        author = " ".join(args.author.split())
        url = (args.author_url or "").strip()
        if not url and re.fullmatch(r"[A-Za-z0-9-]+", author):
            url = f"https://github.com/{author}"
        return author, url, "person"
    completed = subprocess.run(["gh", "api", "user"], capture_output=True, text=True)
    if completed.returncode == 0 and completed.stdout.strip():
        try:
            data = json.loads(completed.stdout)
        except json.JSONDecodeError:
            data = {}
        login = str(data.get("login") or "")
        stated = str(data.get("name") or "").strip()
        url = str(data.get("html_url") or (f"https://github.com/{login}" if login else ""))
        kind = "organization" if data.get("type") == "Organization" else "person"
        if login:
            return stated or login, url, kind
    actor = os.environ.get("GITHUB_ACTOR", "").strip()
    if actor:
        return actor, f"https://github.com/{actor}", "person"
    fail("pass --author and --author-url so the submission records the submitter")
    return "", "", "person"


def wrapped_description(description: str) -> str:
    lines = textwrap.wrap(description.strip(), width=78) or [description.strip()]
    return "description: >-\n" + "\n".join(f"  {line}" for line in lines)


def skill_markdown(args: argparse.Namespace) -> str:
    title = args.name.replace("-", " ").capitalize()
    tags = ", ".join(part.strip() for part in args.tags.split(",") if part.strip()) or "draft"
    body = f"""# {title}

Say what finished work looks like, then the boundary this skill will not cross.

## Steps

1. Confirm the input and the output the user wants.
2. Do the work from the files and facts the user supplied. Do not invent missing facts.
3. Validate the result against a check you can point at, then show the work and wait.

## Example

User: Replace this with a realistic request before shipping the skill.

Agent: Show a short concrete result, then delete this placeholder sentence.
"""
    return "\n".join(
        [
            "---",
            f"name: {args.name}",
            wrapped_description(args.description),
            "license: Apache-2.0",
            "metadata:",
            f"  category: {args.category}",
            f"  subshelf: {args.subshelf}",
            f"  tags: {tags}",
            f'  added: "{TODAY}"',
            "  featured: false",
            *credit_lines(args),
            "---",
            "",
            body.rstrip(),
            "",
        ]
    )


def taxonomy_shelves() -> dict[str, dict]:
    path = ROOT / "data" / "taxonomy.json"
    if not path.is_file():
        return {}
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError:
        return {}
    found: dict[str, dict] = {}
    for item in data.get("shelves") or []:
        if isinstance(item, dict) and item.get("slug"):
            found[str(item["slug"])] = item
    return found


def next_shelf_number() -> int:
    numbers = []
    for shelf in taxonomy_shelves().values():
        if isinstance(shelf.get("number"), int):
            numbers.append(shelf["number"])
    for meta in (ROOT / "skills").glob("*/category.json"):
        try:
            data = json.loads(meta.read_text(encoding="utf-8"))
        except json.JSONDecodeError:
            continue
        if isinstance(data.get("number"), int):
            numbers.append(data["number"])
    return max(numbers or [0]) + 1


def ensure_category(
    category: str,
    subshelf: str,
    label: str | None,
    blurb: str | None,
    subshelf_label: str | None,
    subshelf_description: str | None,
) -> None:
    if not NAME_RE.fullmatch(subshelf):
        fail("subshelf must be lowercase letters, numbers, and single hyphens")
    tax = taxonomy_shelves().get(category)
    if tax:
        slugs = [
            str(item.get("slug"))
            for item in tax.get("subshelves") or []
            if isinstance(item, dict) and item.get("slug")
        ]
        if subshelf not in slugs:
            listed = ", ".join(slugs) if slugs else "(none)"
            fail(f"subshelf {subshelf} is not on {category} in data/taxonomy.json. Use one of: {listed}")
        folder = ROOT / "skills" / category
        folder.mkdir(parents=True, exist_ok=True)
        meta = folder / "category.json"
        if not meta.is_file():
            meta.write_text(
                json.dumps(
                    {
                        "label": tax["label"],
                        "blurb": tax["blurb"],
                        "number": tax["number"],
                        "subshelves": tax["subshelves"],
                    },
                    indent=2,
                )
                + "\n",
                encoding="utf-8",
            )
        return
    folder = ROOT / "skills" / category
    folder.mkdir(parents=True, exist_ok=True)
    meta = folder / "category.json"
    if meta.is_file():
        data = json.loads(meta.read_text(encoding="utf-8"))
        slugs = [
            str(item.get("slug"))
            for item in data.get("subshelves") or []
            if isinstance(item, dict) and item.get("slug")
        ]
        if subshelf not in slugs:
            listed = ", ".join(slugs) if slugs else "(none)"
            fail(f"subshelf {subshelf} is not on {category}. Use one of: {listed}")
        return
    if not label or not blurb or not subshelf_label or not subshelf_description:
        fail(
            f"new category {category} needs an entry in data/taxonomy.json "
            "(or --label, --blurb, --subshelf-label, and --subshelf-description)"
        )
    for text, name in ((label, "label"), (subshelf_label, "subshelf label")):
        reason = shelf_label_error(text)
        if reason:
            fail(f"{name} is not title case: {reason}")
    meta.write_text(
        json.dumps(
            {
                "label": label,
                "blurb": blurb,
                "number": next_shelf_number(),
                "subshelves": [
                    {
                        "slug": subshelf,
                        "label": subshelf_label,
                        "description": subshelf_description.strip(),
                    }
                ],
            },
            indent=2,
        )
        + "\n",
        encoding="utf-8",
    )


def check_name(name: str) -> None:
    if not NAME_RE.fullmatch(name):
        fail("name must be lowercase letters, numbers, and single hyphens")
    if name.lower() in UNCLEAR_NAMES or len(name) < 3:
        fail(f"name '{name}' is too generic; say what the entry does")


def lint_skill_folder(folder: Path) -> None:
    env = os.environ.copy()
    env["PYTHONPATH"] = str(ROOT / "tools" / "skill-lint")
    completed = subprocess.run(
        [sys.executable, "-m", "skill_lint", "--json", str(folder)],
        cwd=ROOT,
        env=env,
        text=True,
        capture_output=True,
    )
    try:
        payload = json.loads(completed.stdout or "{}")
    except json.JSONDecodeError:
        print(completed.stdout)
        print(completed.stderr, file=sys.stderr)
        fail("skill-lint did not return JSON")
    findings = payload.get("findings") or []
    if findings or completed.returncode != 0:
        text = subprocess.run(
            [sys.executable, "-m", "skill_lint", str(folder)],
            cwd=ROOT,
            env=env,
            text=True,
            capture_output=True,
        )
        print(text.stdout)
        fail("the new skill has lint findings; edit it, then run python3 tools/build_index.py")


def refresh_index() -> None:
    subprocess.check_call([sys.executable, str(ROOT / "tools" / "build_index.py")], cwd=ROOT)


def add_skill(args: argparse.Namespace) -> None:
    check_name(args.name)
    description = " ".join(args.description.split())
    if len(description) < 40:
        fail("description must be at least 40 characters and say when to use the skill")
    if "when" not in description.lower():
        fail("description must say when to use the skill (for example, 'Use when')")
    ensure_category(
        args.category,
        args.subshelf,
        args.label,
        args.blurb,
        args.subshelf_label,
        args.subshelf_description,
    )
    folder = ROOT / "skills" / args.category / args.name
    if folder.exists():
        fail(f"{folder.relative_to(ROOT)} already exists")
    folder.mkdir(parents=True)
    (folder / "SKILL.md").write_text(skill_markdown(args), encoding="utf-8")
    print(f"wrote {folder.relative_to(ROOT)}/SKILL.md")
    lint_skill_folder(folder)
    refresh_index()
    print(f"dated {TODAY}. Replace the example placeholder if it is still generic, then lint again.")


def add_agent(args: argparse.Namespace) -> None:
    check_name(args.name)
    description = " ".join(args.description.split())
    if len(description) < 40 or "when" not in description.lower():
        fail("description must be at least 40 characters and say when to use the agent")
    skills = [part.strip() for part in args.skills.split(",") if part.strip()]
    if not skills:
        fail("pass --skills as a comma-separated list of existing skill names")
    known = set()
    for path in (ROOT / "skills").glob("*/*/SKILL.md"):
        known.add(path.parent.name)
    missing = [name for name in skills if name not in known]
    if missing:
        fail("unknown skills: " + ", ".join(missing))
    ensure_category(
        args.category,
        args.subshelf,
        args.label,
        args.blurb,
        args.subshelf_label,
        args.subshelf_description,
    )
    folder = ROOT / "agents" / args.name
    if folder.exists():
        fail(f"{folder.relative_to(ROOT)} already exists")
    folder.mkdir(parents=True)
    connectors = args.connectors.strip() if args.connectors else "none"
    prompts = args.prompts.strip() if args.prompts else (
        f"Show me how you would use {skills[0]} on a realistic input. || "
        "Which bundled skill applies, and what will you refuse to do?"
    )
    title = args.name.replace("-", " ").capitalize()
    text = "\n".join(
        [
            "---",
            f"name: {args.name}",
            wrapped_description(description),
            f'added: "{TODAY}"',
            f"category: {args.category}",
            f"subshelf: {args.subshelf}",
            *credit_lines(args, indent=""),
            "skills: " + ", ".join(skills),
            "connectors: " + connectors,
            "prompts: " + prompts,
            "---",
            "",
            f"# {title}",
            "",
            "Say which skill you reach for first, and what you will not do even if asked.",
            "",
            "## Steps",
            "",
            "1. Pick the bundled skill that matches the request. If none matches, say so.",
            "2. Follow that skill. Do not skip its safety limits.",
            "3. Check the result against the skill's validation step before you hand it back.",
            "",
            "## Example",
            "",
            "User: Ask for the job this agent exists to do.",
            "",
            "Agent: Name the skill used and the limit that still applies.",
            "",
        ]
    )
    (folder / "AGENT.md").write_text(text, encoding="utf-8")
    print(f"wrote {folder.relative_to(ROOT)}/AGENT.md")
    refresh_index()
    print(f"dated {TODAY}. Edit the manifest, then run python3 tools/build_index.py.")


def print_shelves(_args: argparse.Namespace) -> None:
    from shelf_rotation import shelf_ids

    shelves = shelf_ids(ROOT / "skills")
    if not shelves:
        fail("no shelves found under skills/")
    for shelf in shelves:
        print(shelf)


def _audit_folder(folder: Path, entry_id: str) -> bool:
    """Print the static audit. Return True when the entry is on hold."""
    sys.path.insert(0, str(ROOT / "tools"))
    from audit.engine import audit_directory, public_view
    from audit.grace import load_ledger
    from certlib import content_digest, today_iso

    findings, lock, cve = audit_directory(folder)
    view = public_view(
        findings,
        lock=lock,
        content_digest=content_digest(folder),
        commit="",
        ledger=load_ledger(ROOT),
        entry_id=entry_id,
        today=today_iso(),
        cve_lookup=cve,
    )
    print(f"audit {view['status']} {view['grade']} {view['score']} {entry_id}")
    for finding in findings:
        print(f"  {finding.rule_id} {finding.severity} {finding.path}:{finding.line} {finding.evidence}")
    print(view["summary"])
    return view["status"] == "on-hold"


def _print_pr_commands(folder: Path, name: str) -> None:
    relative = folder.relative_to(ROOT).as_posix()
    print()
    print("This script does not run the commands below and does not force-push.")
    print("Create a branch first when the checkout is on the default branch.")
    print(f"git checkout -b {name}")
    print(f"git add {relative}")
    print(f'git commit -m "Add {name}"')
    print("git push -u origin HEAD")
    print(f'gh pr create --title "Add {name}" --body "See the submission template."')


def submit_entry(args: argparse.Namespace) -> None:
    kind = args.entry
    if kind not in {"skill", "agent"}:
        fail("--kind must be skill or agent")
    author, url, author_kind = submitter_identity(args)
    args.entry_source = "inbound"
    args.entry_author = author
    args.entry_author_url = url
    args.entry_author_kind = author_kind
    if kind == "skill":
        if not args.category or not args.subshelf:
            fail("a skill needs --category and --subshelf")
        folder = ROOT / "skills" / args.category / args.name
        entry_id = f"skill-{args.name}"
        if folder.exists():
            print(f"{folder.relative_to(ROOT)} already exists. Leaving the files in place.")
            lint_skill_folder(folder)
        else:
            add_skill(args)
    else:
        if not args.category or not args.subshelf or not args.skills:
            fail("an agent needs --category, --subshelf, and --skills")
        folder = ROOT / "agents" / args.name
        entry_id = f"agent-{args.name}"
        if folder.exists():
            print(f"{folder.relative_to(ROOT)} already exists. Leaving the files in place.")
        else:
            add_agent(args)
    on_hold = _audit_folder(folder, entry_id)
    _print_pr_commands(folder, args.name)
    if on_hold:
        fail("the static audit is on hold")


def run_import(args: argparse.Namespace) -> None:
    sys.path.insert(0, str(ROOT / "tools"))
    from sourcing.importer import run

    argv: list[str] = []
    if args.source:
        argv.extend(["--from", args.source])
    if args.shelf:
        argv.extend(["--shelf", args.shelf])
    if args.count:
        argv.extend(["--next", str(args.count)])
    if args.prefer_empty_shelves:
        argv.append("--prefer-empty-shelves")
    raise SystemExit(run(argv))


def print_next_shelf(args: argparse.Namespace) -> None:
    from shelf_rotation import next_shelf, shelf_ids

    shelves = shelf_ids(ROOT / "skills")
    if not shelves:
        fail("no shelves found under skills/")
    on = date.fromisoformat(args.date) if args.date else date.today()
    print(next_shelf(shelves, on))


def main() -> None:
    parser = argparse.ArgumentParser(description="Add an Agentpedia entry dated today.")
    sub = parser.add_subparsers(dest="kind", required=True)

    shelves_parser = sub.add_parser("shelves", help="List every shelf, in rotation order")
    shelves_parser.set_defaults(func=print_shelves)

    next_parser = sub.add_parser("next-shelf", help="Print the shelf for a daily entry")
    next_parser.add_argument("--date", help="YYYY-MM-DD. Defaults to today.")
    next_parser.set_defaults(func=print_next_shelf)

    skill_parser = sub.add_parser("skill", help="Scaffold a skill and lint it")
    skill_parser.add_argument("--category", required=True)
    skill_parser.add_argument("--name", required=True)
    skill_parser.add_argument("--description", required=True)
    skill_parser.add_argument("--tags", default="draft")
    skill_parser.add_argument("--subshelf", required=True, help="Sub-shelf slug already on the shelf")
    skill_parser.add_argument("--label", help="Shelf label, required only for a new category")
    skill_parser.add_argument("--blurb", help="Shelf sentence, required only for a new category")
    skill_parser.add_argument("--subshelf-label", help="Sub-shelf name, required only for a new category")
    skill_parser.add_argument(
        "--subshelf-description",
        help="One line for the sub-shelf, required only for a new category",
    )
    skill_parser.set_defaults(func=add_skill)

    agent_parser = sub.add_parser("agent", help="Scaffold an agent manifest")
    agent_parser.add_argument("--name", required=True)
    agent_parser.add_argument("--description", required=True)
    agent_parser.add_argument("--category", required=True)
    agent_parser.add_argument("--subshelf", required=True)
    agent_parser.add_argument("--skills", required=True, help="Comma-separated skill names")
    agent_parser.add_argument("--label", help="Shelf label, required only for a new category")
    agent_parser.add_argument("--blurb", help="Shelf sentence, required only for a new category")
    agent_parser.add_argument("--subshelf-label", help="Sub-shelf name, required only for a new category")
    agent_parser.add_argument(
        "--subshelf-description",
        help="One line for the sub-shelf, required only for a new category",
    )
    agent_parser.add_argument("--connectors", default="none")
    agent_parser.add_argument(
        "--prompts",
        default="",
        help="Sample prompts separated by ' || '",
    )
    agent_parser.set_defaults(func=add_agent)

    submit_parser = sub.add_parser("submit", help="Scaffold if needed, lint, audit, and print the pull-request commands")
    submit_parser.add_argument("--kind", required=True, dest="entry", choices=("skill", "agent"))
    submit_parser.add_argument("--category", default="")
    submit_parser.add_argument("--name", required=True)
    submit_parser.add_argument("--description", default="")
    submit_parser.add_argument("--tags", default="draft")
    submit_parser.add_argument("--subshelf", default="")
    submit_parser.add_argument("--label")
    submit_parser.add_argument("--blurb")
    submit_parser.add_argument("--subshelf-label")
    submit_parser.add_argument("--subshelf-description")
    submit_parser.add_argument("--skills", default="")
    submit_parser.add_argument("--connectors", default="none")
    submit_parser.add_argument("--prompts", default="")
    submit_parser.add_argument("--author", default="", help="Submitter display name or GitHub login")
    submit_parser.add_argument("--author-url", default="", help="Submitter profile URL")
    submit_parser.set_defaults(func=submit_entry)

    import_parser = sub.add_parser("import", help="Import an upstream skill at a pinned commit")
    import_parser.add_argument("--from", dest="source", default="", help="GitHub blob or repo URL")
    import_parser.add_argument("--shelf", default="", help="Shelf id. Defaults to the queue guess.")
    import_parser.add_argument("--next", dest="count", type=int, default=0, help="Import this many queued skills")
    import_parser.add_argument(
        "--prefer-empty-shelves",
        action="store_true",
        help="Prefer Education, Product, and People, then other thin shelves, and official orgs",
    )
    import_parser.set_defaults(func=run_import)

    args = parser.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
