#!/usr/bin/env python3
"""Flag missing joint targets in a MuJoCo MJCF fragment. Does not start MuJoCo."""
from __future__ import annotations
import argparse, re
from pathlib import Path

BODY = re.compile(r'<body\s+[^>]*name="([^"]+)"')
JOINT = re.compile(r'<joint\s+[^>]*name="([^"]+)"')
MOTOR = re.compile(r'<(?:motor|position|velocity|general)\s+[^>]*joint="([^"]+)"')

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('scene', type=Path)
    args = parser.parse_args()
    text = args.scene.read_text(encoding='utf-8')
    bodies = BODY.findall(text)
    joints = JOINT.findall(text)
    motors = MOTOR.findall(text)
    missing = [j for j in motors if j not in joints]
    print(f'bodies={len(bodies)}')
    print(f'joints={len(joints)}')
    print(f'actuators={len(motors)}')
    print(f'missing_joint_targets={len(missing)}')
    for name in missing:
        print(f'missing_joint={name}')
    print(f'status={"fail" if missing else "pass"}')
    print('starts_mujoco=no')
    print('talks_to_hardware=no')

if __name__ == '__main__':
    main()
