#!/usr/bin/env python3
"""Summarize watched wallet transfers from a CSV. Does not send funds."""
from __future__ import annotations
import argparse, csv
from pathlib import Path

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('csv_path', type=Path)
    args = parser.parse_args()
    rows = list(csv.DictReader(args.csv_path.open(newline='', encoding='utf-8-sig')))
    incoming = sum(1 for r in rows if r.get('direction') == 'in')
    outgoing = sum(1 for r in rows if r.get('direction') == 'out')
    print(f'transfers={len(rows)}')
    print(f'incoming={incoming}')
    print(f'outgoing={outgoing}')
    print('sends_funds=no')
    print('signs_tx=no')

if __name__ == '__main__':
    main()
