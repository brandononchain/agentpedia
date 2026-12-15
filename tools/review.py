#!/usr/bin/env python3
"""Maintainer review CLI for Agentpedia Certified promotion.

Approval is intentional and local (or via PR). This tool never invents a
Verified run. It only promotes a current Verified record to Certified after a
named reviewer records checklist notes.

Examples
--------
  python3 tools/review.py queue
  python3 tools/review.py show csv-profile
  python3 tools/review.py approve csv-profile --reviewer brandon --notes "..."
"""

from __future__ import annotations

import argparse
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))

from certlib import (  # noqa: E402
    CertError,
    LOGIN_RE,
    RECORDS_DIR,
    RESULTS_DIR,
    load_json,
    load_records,
    parse_date,
    save_record,
    today_iso,
)

CHECKLIST_PATH = ROOT / "data" / "review-checklist.json"
CATALOG_PATH = ROOT / "data" / "catalog.json"
CERTS_PATH = ROOT / "data" / "certificates.json"

ALIASES = {
    "brandon": "brandononchain",
}


def load_checklist() -> dict:
    if not CHECKLIST_PATH.is_file():
        raise CertError(f"missing checklist at {CHECKLIST_PATH}")
    data = load_json(CHECKLIST_PATH)
    if data.get("schema") != "agentpedia.review-checklist.v1":
        raise CertError("review checklist schema mismatch")
    items = data.get("items")
    if not isinstance(items, list) or not items:
        raise CertError("review checklist has no items")
    return data


def resolve_slug(slug: str) -> str:
    text = slug.strip()
    if text.startswith("skill-") or text.startswith("agent-"):
        return text
    if (RECORDS_DIR / f"skill-{text}.json").is_file():
        return f"skill-{text}"
    if (RECORDS_DIR / f"agent-{text}.json").is_file():
        return f"agent-{text}"
    return f"skill-{text}"


def resolve_reviewer(value: str) -> str:
    login = ALIASES.get(value.strip().lower(), value.strip())
    if not LOGIN_RE.fullmatch(login):
        raise CertError("reviewer must be a GitHub login (or the alias brandon)")
    return login


def entry_title(identifier: str) -> str:
    if CERTS_PATH.is_file():
        catalog = load_json(CERTS_PATH)
        for document in catalog.get("certificates") or []:
            payload = document.get("payload") or {}
            if payload.get("id") == identifier:
                subject = payload.get("subject") or {}
                return str(subject.get("title") or identifier)
    if CATALOG_PATH.is_file():
        catalog = load_json(CATALOG_PATH)
        kind, _, name = identifier.partition("-")
        key = "skills" if kind == "skill" else "agents"
        for entry in catalog.get(key) or []:
            if entry.get("name") == name:
                return str(entry.get("title") or name)
    return identifier


def verification_ok(identifier: str, record: dict) -> tuple[bool, str]:
    result_path = RESULTS_DIR / f"{identifier}.json"
    if not result_path.is_file():
        return False, "no check result"
    result = load_json(result_path)
    if result.get("ok") is not True:
        return False, "check result did not pass"
    if result.get("producer") != "agentpedia-verify-checks":
        return False, "result producer is not the check harness"
    if result.get("contentDigest") != record.get("contentDigest"):
        return False, "result digest does not match the certificate record"
    if result.get("sourceCommit") != record.get("sourceCommit"):
        return False, "result commit does not match the certificate record"
    return True, "verified run is current on the record"


def queue_entries() -> list[dict]:
    records = load_records()
    rows: list[dict] = []
    for identifier, record in sorted(records.items()):
        if record.get("tier") != "verified":
            continue
        ok, reason = verification_ok(identifier, record)
        if not ok:
            continue
        rows.append(
            {
                "id": identifier,
                "slug": record["subject"]["name"],
                "kind": record["subject"]["kind"],
                "title": entry_title(identifier),
                "issuedAt": record.get("issuedAt"),
                "reason": reason,
                "checklistPath": "/review-queue#" + identifier,
            }
        )
    return rows


def cmd_queue(_: argparse.Namespace) -> int:
    rows = queue_entries()
    if not rows:
        print("review queue is empty")
        return 0
    print(f"{len(rows)} Verified entr{'y' if len(rows) == 1 else 'ies'} awaiting Certified review")
    for row in rows:
        print(f"- {row['id']}: {row['title']}")
    return 0


def cmd_show(args: argparse.Namespace) -> int:
    checklist = load_checklist()
    identifier = resolve_slug(args.slug)
    records = load_records()
    record = records.get(identifier)
    if record is None:
        print(f"error: no certificate record for {identifier}", file=sys.stderr)
        return 1
    ok, reason = verification_ok(identifier, record)
    print(f"id: {identifier}")
    print(f"title: {entry_title(identifier)}")
    print(f"tier: {record.get('tier')}")
    print(f"verification: {reason}")
    print("checklist:")
    for item in checklist["items"]:
        print(f"- [{item['id']}] {item['title']}: {item['prompt']}")
    if not ok:
        print("This entry is not eligible for Certified until Verified checks are current.", file=sys.stderr)
        return 1
    if record.get("tier") == "certified":
        print("Already Certified.")
    elif record.get("tier") != "verified":
        print(f"Tier is {record.get('tier')}; only Verified entries can be approved.", file=sys.stderr)
        return 1
    return 0


def format_notes(notes: str, checklist: dict) -> str:
    text = notes.strip()
    if not text:
        raise CertError("notes are required")
    if len(text) > 2000:
        raise CertError("notes must be at most 2000 characters")
    ids = [str(item.get("id") or "") for item in checklist["items"]]
    covered = sum(1 for item_id in ids if item_id and item_id in text.lower())
    if covered < 3:
        # Require the reviewer to touch most of the checklist themes in free text.
        raise CertError(
            "notes should address the checklist (security, scope, boundaries, attribution, quality). "
            "Mention at least three of those themes by name."
        )
    return text


def cmd_approve(args: argparse.Namespace) -> int:
    checklist = load_checklist()
    identifier = resolve_slug(args.slug)
    records = load_records()
    record = records.get(identifier)
    if record is None:
        print(f"error: no certificate record for {identifier}", file=sys.stderr)
        return 1
    if record.get("tier") != "verified":
        print(
            f"error: {identifier} is {record.get('tier')}, not verified. "
            "Only Verified entries can be promoted to Certified.",
            file=sys.stderr,
        )
        return 1
    ok, reason = verification_ok(identifier, record)
    if not ok:
        print(f"error: {identifier} is not eligible ({reason})", file=sys.stderr)
        return 1
    try:
        reviewer = resolve_reviewer(args.reviewer)
        notes = format_notes(args.notes, checklist)
        reviewed_on = args.date or today_iso()
        parse_date(reviewed_on)
        if parse_date(reviewed_on) > parse_date(today_iso()):
            raise CertError("review date is in the future")
    except CertError as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 1

    if args.dry_run:
        print(f"dry-run: would promote {identifier} to certified as {reviewer} on {reviewed_on}")
        print(notes)
        return 0

    record["tier"] = "certified"
    record["review"] = {
        "reviewer": reviewer,
        "date": reviewed_on,
        "notes": notes,
        "checklist": [item["id"] for item in checklist["items"]],
        "recordedAt": datetime.now(timezone.utc).isoformat(),
    }
    save_record(record)
    print(f"promoted {identifier} to certified (reviewer={reviewer})")
    print("Rebuild the catalog with python3 tools/build_index.py so the site picks up the claim.")
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="command", required=True)

    queue_parser = sub.add_parser("queue", help="List Verified entries awaiting Certified review")
    queue_parser.set_defaults(func=cmd_queue)

    show_parser = sub.add_parser("show", help="Show the checklist for one entry")
    show_parser.add_argument("slug", help="Entry slug or certificate id")
    show_parser.set_defaults(func=cmd_show)

    approve_parser = sub.add_parser("approve", help="Record a review and promote Verified to Certified")
    approve_parser.add_argument("slug", help="Entry slug or certificate id")
    approve_parser.add_argument("--reviewer", required=True, help="GitHub login, or brandon")
    approve_parser.add_argument("--notes", required=True, help="Checklist notes (1–2000 chars)")
    approve_parser.add_argument("--date", help="Review date YYYY-MM-DD (default: today UTC)")
    approve_parser.add_argument("--dry-run", action="store_true", help="Print the review without writing")
    approve_parser.set_defaults(func=cmd_approve)

    args = parser.parse_args(argv)
    try:
        return args.func(args)
    except CertError as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
