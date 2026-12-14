#!/usr/bin/env python3
"""Validate a Conventional Commits draft against the skill's subject rules."""
from __future__ import annotations
import argparse, re
from pathlib import Path

HEADER = re.compile(r'^(?P<type>feat|fix|docs|refactor|test|chore|perf)(?:\((?P<scope>[^()\s]+)\))?: (?P<sub>\S.*)$')

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('message', type=Path)
    args = parser.parse_args()
    text = args.message.read_text(encoding='utf-8').replace('\r\n','\n')
    lines = text.splitlines()
    if not lines:
        raise SystemExit('empty')
    match = HEADER.fullmatch(lines[0])
    if not match:
        print('ok=no')
        print('reason=header')
        return
    subject = match.group('sub')
    trailing_period = subject.endswith('.')
    too_long = len(lines[0]) > 72 or len(subject) > 50
    blank_ok = len(lines) == 1 or lines[1] == ''
    print('ok=yes' if match and not trailing_period and not too_long and blank_ok else 'ok=no')
    print(f'type={match.group("type")}')
    print(f'scope={match.group("scope") or ""}')
    print(f'subject_len={len(subject)}')
    print(f'trailing_period={"yes" if trailing_period else "no"}')
    print(f'blank_before_body={"yes" if blank_ok else "no"}')
    print('amends=no')
    print('pushes=no')

if __name__ == '__main__':
    main()
