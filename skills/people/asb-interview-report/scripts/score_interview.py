#!/usr/bin/env python3
"""Summarize ASB-style interview dimension scores. Does not hire or reject."""
from __future__ import annotations
import argparse, re
from pathlib import Path

LINE = re.compile(r'^dimension=(?P<dim>\S+)\s+score=(?P<score>\d+)\s+evidence=(?P<ev>.+)$')

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('scores', type=Path)
    args = parser.parse_args()
    rows = [LINE.match(line).groupdict() for line in args.scores.read_text(encoding='utf-8').splitlines() if line.strip()]
    values = [int(r['score']) for r in rows]
    low = [r['dim'] for r in rows if int(r['score']) <= 2]
    print(f'dimensions={len(rows)}')
    print(f'average={sum(values)/len(values):.2f}')
    print(f'low_scores={len(low)}')
    for dim in low:
        print(f'low={dim}')
    print('hires=no')
    print('rejects=no')

if __name__ == '__main__':
    main()
