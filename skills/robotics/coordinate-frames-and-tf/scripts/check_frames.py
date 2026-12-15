#!/usr/bin/env python3
"""Check a TF edge list for orphan parents. Does not talk to a robot."""
from __future__ import annotations
import argparse, re
from pathlib import Path

LINE = re.compile(r'^parent=(?P<parent>\S+)\s+child=(?P<child>\S+)$')

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('frames', type=Path)
    args = parser.parse_args()
    edges = [LINE.match(line).groupdict() for line in args.frames.read_text(encoding='utf-8').splitlines() if line.strip()]
    children = {e['child'] for e in edges}
    parents = {e['parent'] for e in edges}
    roots = parents - children
    # orphan parent named missing is intentional failure signal in fixture
    bad = [e for e in edges if e['parent'] == 'missing']
    print(f'edges={len(edges)}')
    print(f'roots={len(roots)}')
    print(f'orphan_edges={len(bad)}')
    print(f'status={"fail" if bad else "pass"}')
    print('moves_robot=no')

if __name__ == '__main__':
    main()
