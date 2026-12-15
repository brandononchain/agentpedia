#!/usr/bin/env python3
"""Check a CFU question list covers recall, explain, and apply levels."""
from __future__ import annotations
import argparse, re
from pathlib import Path

LINE = re.compile(r'^q=(?P<q>.+)\s+level=(?P<level>\S+)$')

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('questions', type=Path)
    args = parser.parse_args()
    rows = []
    for line in args.questions.read_text(encoding='utf-8').splitlines():
        m = LINE.match(line)
        if m:
            rows.append(m.groupdict())
    levels = {r['level'] for r in rows}
    print(f'questions={len(rows)}')
    print(f'levels={",".join(sorted(levels))}')
    print(f'covers_three={"yes" if levels >= {"recall","explain","apply"} else "no"}')
    print('grades_students=no')

if __name__ == '__main__':
    main()
