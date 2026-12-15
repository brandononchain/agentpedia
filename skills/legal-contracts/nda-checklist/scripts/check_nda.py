#!/usr/bin/env python3
"""Checklist whether five NDA items appear in pasted text. Not legal advice."""
from __future__ import annotations
import argparse, re
from pathlib import Path

CHECKS = [
    ('parties', re.compile(r'\bbetween\b.+\band\b', re.I)),
    ('definition', re.compile(r'confidential information', re.I)),
    ('exclusions', re.compile(r'exclusion', re.I)),
    ('term', re.compile(r'\bterm\b|\byears?\b', re.I)),
    ('return_or_destroy', re.compile(r'return|destroy|delete', re.I)),
]

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('nda', type=Path)
    args = parser.parse_args()
    text = args.nda.read_text(encoding='utf-8')
    present = 0
    for name, pattern in CHECKS:
        ok = bool(pattern.search(text))
        present += int(ok)
        print(f'{name}={"present" if ok else "missing"}')
    print(f'present_count={present}')
    print('legal_advice=no')
    print('sign_recommendation=no')

if __name__ == '__main__':
    main()
