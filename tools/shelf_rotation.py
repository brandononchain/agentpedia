"""Pick the shelf for the next daily entry.

Occupied taxonomy shelves (those with at least one SKILL.md) are in the
rotation, in alphabetical id order. The calendar day selects one shelf, and a
run of days equal to the shelf count visits each shelf once.
"""

from __future__ import annotations

from datetime import date
from pathlib import Path


def shelf_ids(skills_root: Path) -> list[str]:
    if not skills_root.is_dir():
        return []
    names = []
    for path in sorted(skills_root.iterdir()):
        if not path.is_dir() or not (path / "category.json").is_file():
            continue
        if any((child / "SKILL.md").is_file() for child in path.iterdir() if child.is_dir()):
            names.append(path.name)
    return names


def next_shelf(shelves: list[str], on: date) -> str:
    if not shelves:
        raise ValueError("no shelves to rotate")
    return shelves[on.toordinal() % len(shelves)]
