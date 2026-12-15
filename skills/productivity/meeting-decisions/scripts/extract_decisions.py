#!/usr/bin/env python3
"""Extract decisions and actions from meeting notes. Does not send calendar invites."""
from __future__ import annotations
import argparse, re
from pathlib import Path

LINE = re.compile(r'^(?P<kind>decision|action)=(?P<text>.+)\s+owner=(?P<owner>\S+)\s+due=(?P<due>\S+)$')

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('notes', type=Path)
    args = parser.parse_args()
    rows = [LINE.match(line).groupdict() for line in args.notes.read_text(encoding='utf-8').splitlines() if line.strip()]
    decisions = [r for r in rows if r['kind']=='decision']
    actions = [r for r in rows if r['kind']=='action']
    missing_due = sum(1 for r in rows if r['due'] in {'','tbd','none'})
    print(f'rows={len(rows)}')
    print(f'decisions={len(decisions)}')
    print(f'actions={len(actions)}')
    print(f'missing_due={missing_due}')
    print('sends_invites=no')

if __name__ == '__main__':
    main()
