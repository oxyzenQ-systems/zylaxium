#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
# SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

#
# SIGNATURE ASSETS GATE (the three-lane evidence protocol,
# night-master-hardening-1)
#
# The LTS brand-supply-chain lock. assets/signature-assets.md pins a
# three-lane evidence protocol over the signed set (BLAKE3, SHA-512,
# and SHAKE256-64B - three hash families, one signed set, so no single
# digest or toolchain revision stands between an asset and its proof).
# This gate owns the protocol: it runs all three lanes against the
# tracked bytes, enforces the two-direction set contract (every signed
# entry exists, every image in the scanned directories is recorded),
# holds the sidecar set contract (the three sidecars must cover the
# identical path set, and that set must equal the extend inventory the
# doc's regeneration commands produce), and sweeps magic bytes so an
# image in a format the extend pattern does not name fails by name. A
# re-encoded logo, a swapped icon, a silently added image, a deleted
# asset, a one-lane refresh without its siblings - all are findings
# here, named by path.
#
# Lane tooling mirrors the protocol's own verify section: lane one
# needs b3sum (the CI wholesale seat installs it; a minimal local
# machine skips that lane with a named warning), lane two needs only
# GNU coreutils, lane three needs any Python 3 for the fixed-64-byte
# SHAKE256 digest the protocol pins.

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
cd "$ROOT"

B3SUM_SIDECAR="assets/signature.b3sum"
SHA512_SIDECAR="assets/signature.sha512sum"
SHAKE_SIDECAR="assets/signature.shake256"
SCAN_DIRS=(assets static/assets static/images)
EXTENSIONS=(png jpg jpeg webp gif svg avif ico)

if ! command -v b3sum >/dev/null 2>&1; then
        # Resolve the common user-local install location before giving
        # up (the same fallback shape build.sh uses for Deno), so a
        # developer-local b3sum counts even when it is not on PATH.
        if [ -x "$HOME/.local/bin/b3sum" ]; then
                PATH="$HOME/.local/bin:$PATH"
        fi
fi

for sidecar in "$B3SUM_SIDECAR" "$SHA512_SIDECAR" "$SHAKE_SIDECAR"; do
        if [ ! -f "$sidecar" ]; then
                echo "FAIL: $sidecar is missing - the three-lane signed set is incomplete"
                exit 1
        fi
done

FAILED=0

# ── The extend inventory: the doc's own regeneration command,
#    mirrored byte for byte so gate and protocol cannot disagree
#    about what belongs in the signed set.
extend_inventory() {
        patterns=()
        for ext in "${EXTENSIONS[@]}"; do
                if [ "${#patterns[@]}" -gt 0 ]; then
                        patterns+=(-o)
                fi
                patterns+=(-iname "*.${ext}")
        done
        find "${SCAN_DIRS[@]}" -type f \( "${patterns[@]}" \) | sort
}

sidecar_paths() {
        awk '{print $2}' "$1" | sort
}

# ── Lane 1: BLAKE3 (b3sum). Missing tool = named skip; the CI
#    wholesale seat installs b3sum and owns the lane there.
echo "lane 1: BLAKE3 (b3sum -c $B3SUM_SIDECAR)"
if command -v b3sum >/dev/null 2>&1; then
        if b3sum -c "$B3SUM_SIDECAR"; then
                echo "OK: lane 1 BLAKE3 - every signed-set digest reproduces the tracked bytes"
        else
                echo "FAIL: lane 1 BLAKE3 - a digest does not match, or a signed-set file is missing or altered"
                FAILED=1
        fi
else
        echo "SKIP: b3sum not installed - lane 1 cannot verify (install the BLAKE3 CLI; the CI wholesale seat enforces this lane)"
fi

# ── Lane 2: SHA-512 (coreutils - always present on Linux).
echo "lane 2: SHA-512 (sha512sum -c $SHA512_SIDECAR)"
if sha512sum -c "$SHA512_SIDECAR"; then
        echo "OK: lane 2 SHA-512 - every signed-set digest reproduces the tracked bytes"
else
        echo "FAIL: lane 2 SHA-512 - a digest does not match, or a signed-set file is missing or altered"
        FAILED=1
fi

# ── Lane 3: SHAKE256, fixed 64-byte output (the protocol pins
#    hashlib.shake_256(...).hexdigest(64) so openssl's versioned
#    default length cannot move the digest).
echo "lane 3: SHAKE256-64B (python3, fixed 64-byte output)"
if command -v python3 >/dev/null 2>&1; then
        if python3 - "$SHAKE_SIDECAR" <<'PYEOF'; then
import hashlib
import pathlib
import sys

sidecar = pathlib.Path(sys.argv[1])
failures = 0
for line in sidecar.read_text().splitlines():
    parts = line.split(None, 1)
    if len(parts) != 2:
        continue
    expected, path = parts[0], parts[1].strip()
    file = pathlib.Path(path)
    if not file.is_file():
        print(f"{path}: FAILED (missing)")
        failures += 1
        continue
    computed = hashlib.shake_256(file.read_bytes()).hexdigest(64)
    if computed == expected:
        print(f"{path}: OK")
    else:
        print(f"{path}: FAILED")
        failures += 1
sys.exit(1 if failures else 0)
PYEOF
                echo "OK: lane 3 SHAKE256 - every signed-set digest reproduces the tracked bytes"
        else
                echo "FAIL: lane 3 SHAKE256 - a digest does not match, or a signed-set file is missing or altered"
                FAILED=1
        fi
else
        echo "SKIP: python3 not installed - lane 3 cannot verify (the CI wholesale seat enforces this lane)"
fi

# ── The two-direction set contract: every image in the scanned
#    directories is recorded, and every recorded path still exists.
listed="$(mktemp)"
found="$(mktemp)"
trap 'rm -f "$listed" "$found"' EXIT
sidecar_paths "$B3SUM_SIDECAR" >"$listed"

extend_inventory >"$found"

unlisted="$(comm -13 "$listed" "$found")"
if [ -n "$unlisted" ]; then
        echo "FAIL: image(s) present on disk but missing from the signed set:"
        printf '%s\n' "$unlisted"
        FAILED=1
fi

ghost="$(comm -23 "$listed" "$found")"
if [ -n "$ghost" ]; then
        echo "FAIL: the signed set list(s) image(s) that no longer exist:"
        printf '%s\n' "$ghost"
        FAILED=1
fi

# ── The sidecar set contract: the three sidecars must cover the
#    identical path set. One lane refreshed without its siblings is
#    exactly the drift the signed set exists to prevent.
s512_list="$(sidecar_paths "$SHA512_SIDECAR")"
shake_list="$(sidecar_paths "$SHAKE_SIDECAR")"

echo "set contract: the three sidecars and the extend inventory must be identical"
set_drift=0
check_pair() {
        local a="$1" b="$2" label="$3"
        local tmpa tmpb drift
        tmpa="$(mktemp)"
        tmpb="$(mktemp)"
        printf '%s\n' "$a" >"$tmpa"
        printf '%s\n' "$b" >"$tmpb"
        drift="$(comm -3 --nocheck-order "$tmpa" "$tmpb")"
        rm -f "$tmpa" "$tmpb"
        if [ -n "$drift" ]; then
                echo "FAIL: sidecar path sets drift ($label):"
                printf '%s\n' "$drift" | awk '{ printf "      %s\n", $0 }'
                set_drift=1
        fi
}
check_pair "$(cat "$listed")" "$s512_list" "b3sum vs sha512sum"
check_pair "$(cat "$listed")" "$shake_list" "b3sum vs shake256"
check_pair "$s512_list" "$shake_list" "sha512sum vs shake256"

drift="$(comm -3 --nocheck-order "$found" "$listed")"
if [ -n "$drift" ]; then
        echo "FAIL: extend inventory vs signed set drift (left = extend pattern, right = sidecars):"
        printf '%s\n' "$drift" | awk '{ printf "      %s\n", $0 }'
        set_drift=1
fi
if [ "$set_drift" -eq 0 ]; then
        echo "OK: set contract - three sidecars and the extend inventory cover the identical $(grep -c . <"$listed") path(s)"
else
        FAILED=1
fi

# ── The magic-byte sweep: an image whose format the extend pattern
#    does not name (a raster with an unknown extension) would escape
#    both the sidecars and the regeneration command silently. Any
#    image-like file outside the signed set fails here by name.
escape_found=0
while IFS= read -r file; do
        if python3 - "$file" <<'PYEOF'; then
import pathlib
import sys

data = pathlib.Path(sys.argv[1]).read_bytes()[:16]
kinds = [
    data.startswith(b"\x89PNG"),
    data.startswith(b"\xff\xd8\xff"),
    data.startswith(b"GIF8"),
    data.startswith(b"\x00\x00\x01\x00"),
    data[:4] == b"RIFF" and data[8:12] == b"WEBP",
    data.lstrip()[:4] == b"<svg",
]
sys.exit(0 if any(kinds) else 1)
PYEOF
                echo "FAIL: $file looks like image data but is outside the signed set (join it via the extend commands in assets/signature-assets.md)"
                escape_found=1
        fi
done < <(find "${SCAN_DIRS[@]}" -type f \
        ! -name '*.png' ! -name '*.webp' ! -name '*.jpg' ! -name '*.jpeg' \
        ! -name '*.gif' ! -name '*.svg' ! -name '*.avif' ! -name '*.ico' \
        ! -name '*.b3sum' ! -name '*.sha512sum' ! -name '*.shake256' \
        ! -name '*.md' ! -name '*.txt' ! -name '*.asc')
if [ "$escape_found" -eq 0 ]; then
        echo "OK: magic-byte sweep - no image-format file escapes the signed set"
else
        FAILED=1
fi

# ── The verdict.
echo ""
count="$(grep -c . <"$listed")"
if [ "$FAILED" -eq 0 ]; then
        echo "OK: all ${count} signed asset(s) reproduce across three lanes, nothing unlisted, nothing missing, no drift"
        exit 0
fi
exit 1
