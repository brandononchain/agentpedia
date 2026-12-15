"""Maintainer review CLI for Certified promotion."""

from __future__ import annotations

import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "tools"))

import review  # noqa: E402
from certlib import CertError  # noqa: E402


def test_resolve_reviewer_alias():
    assert review.resolve_reviewer("brandon") == "brandononchain"
    assert review.resolve_reviewer("brandononchain") == "brandononchain"


def test_notes_require_checklist_themes():
    checklist = {
        "items": [
            {"id": "security"},
            {"id": "scope"},
            {"id": "boundaries"},
            {"id": "attribution"},
            {"id": "quality"},
        ]
    }
    with pytest.raises(CertError):
        review.format_notes("looks fine", checklist)
    notes = review.format_notes(
        "Checked security, scope, and boundaries. Attribution is clear. Quality of the checks is real.",
        checklist,
    )
    assert "security" in notes.lower()


def test_queue_only_lists_verified(monkeypatch):
    monkeypatch.setattr(
        review,
        "load_records",
        lambda: {
            "skill-a": {
                "tier": "verified",
                "subject": {"kind": "skill", "name": "a"},
                "contentDigest": "sha256:" + "ab" * 32,
                "sourceCommit": "a" * 40,
                "issuedAt": "2026-12-01",
            },
            "skill-b": {
                "tier": "listed",
                "subject": {"kind": "skill", "name": "b"},
                "contentDigest": "sha256:" + "cd" * 32,
                "sourceCommit": "b" * 40,
                "issuedAt": "2026-12-01",
            },
        },
    )
    monkeypatch.setattr(review, "verification_ok", lambda _i, _r: (True, "ok"))
    monkeypatch.setattr(review, "entry_title", lambda identifier: identifier)
    rows = review.queue_entries()
    assert [row["id"] for row in rows] == ["skill-a"]
