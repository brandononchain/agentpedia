#!/usr/bin/env python3
"""Pivot a benchmark CSV into model averages. Does not call a model API."""
from __future__ import annotations
import argparse, csv
from collections import defaultdict
from pathlib import Path

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('csv_path', type=Path)
    args = parser.parse_args()
    rows = list(csv.DictReader(args.csv_path.open(newline='', encoding='utf-8-sig')))
    by_model = defaultdict(list)
    for row in rows:
        by_model[row['model']].append(float(row['score']))
    print(f'rows={len(rows)}')
    print(f'models={len(by_model)}')
    for model, scores in sorted(by_model.items()):
        avg = sum(scores)/len(scores)
        print(f'{model}_avg={avg:.2f}')
    print('calls_model=no')

if __name__ == '__main__':
    main()
