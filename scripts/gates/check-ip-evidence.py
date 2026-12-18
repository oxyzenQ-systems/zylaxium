#!/usr/bin/env python3
# SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
# SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

import hashlib
import re
import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
MANIFESTS = ROOT / "IP-EVIDENCE/manifests"


def read_manifest(name, length):
    entries = {}
    for line in (MANIFESTS / name).read_text().splitlines():
        digest, path = line.split("  ", 1)
        if not re.fullmatch(rf"[0-9a-f]{{{length}}}", digest):
            raise ValueError(f"Invalid digest in {name}")
        resolved = (ROOT / path).resolve()
        if not resolved.is_relative_to(ROOT / "IP-EVIDENCE") or path in entries:
            raise ValueError(f"Invalid or duplicate path in {name}: {path}")
        entries[path] = digest
    if not entries:
        raise ValueError(f"Empty manifest: {name}")
    return entries


def main():
    b3sum = shutil.which("b3sum")
    if not b3sum:
        raise SystemExit("b3sum is required to verify IP evidence")
    sha = read_manifest("SHA512SUMS.txt", 128)
    shake = read_manifest("SHAKE256-512SUMS.txt", 128)
    blake = read_manifest("BLAKE3SUMS.txt", 64)
    if sha.keys() != shake.keys() or sha.keys() != blake.keys():
        raise SystemExit("IP evidence manifest inventories differ")
    for path in sha:
        data = (ROOT / path).read_bytes()
        actual = (
            hashlib.sha512(data).hexdigest(),
            hashlib.shake_256(data).hexdigest(64),
            subprocess.check_output([b3sum], input=data).decode().split()[0],
        )
        if actual != (sha[path], shake[path], blake[path]):
            raise SystemExit(f"IP evidence digest mismatch: {path}")
    print(f"IP evidence verified across three hashes for {len(sha)} files")


if __name__ == "__main__":
    main()
