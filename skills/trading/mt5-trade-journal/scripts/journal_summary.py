#!/usr/bin/env python3
"""Summarize a pasted MT5 trade journal CSV. Does not place or close trades."""
from __future__ import annotations
import argparse, csv
from pathlib import Path

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('csv_path', type=Path)
    args = parser.parse_args()
    rows = list(csv.DictReader(args.csv_path.open(newline='', encoding='utf-8-sig')))
    pnls = []
    for row in rows:
        try:
            pnls.append(float(row.get('pnl') or 'nan'))
        except ValueError:
            pass
    wins = sum(1 for p in pnls if p > 0)
    losses = sum(1 for p in pnls if p < 0)
    total = sum(p for p in pnls if p == p)
    print(f'rows={len(rows)}')
    print(f'trades_with_pnl={len(pnls)}')
    print(f'wins={wins}')
    print(f'losses={losses}')
    print(f'net_pnl={total:.2f}')
    print('places_orders=no')

if __name__ == '__main__':
    main()
