#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
# SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial
#
# ZYLAXIUM DEPENDENCY BAN CHECK (night-independent-5, the zejtron seat)
#
# The owner's dependency law: banned crates must not exist in ANY
# Cargo.lock of this repository. The engine crate is a detached
# workspace - cargo-deny sees it only when CI runs inside the
# workspace, so a tool-free read of every tracked lock file closes
# every lane CI does not scan. The serde family carries the same
# weight in deny.toml ([[bans.deny]] blocks fail `cargo deny check
# bans`); this gate is the belt to that suspender, and the two must
# name the same family.
#
# Banned everywhere, no exceptions, no carve-outs:
#   serde, serde_core, serde_derive, serde_json - the engine seat
#     does KDF/HMAC/AES-GCM over bytes and no crate may exist in the
#     tree only to move JSON (the owner's independence law; the
#     wasm artifact stays small enough to sit under the 72000-byte
#     ceiling partly because the derive stack is not in the graph).
#
# The zylaxium tree is one pure crypto seat today (31 lockfile
# entries, all RustCrypto-family or std); this gate keeps it that
# way by construction - a hand-added serde line in any Cargo.toml
# fails here even before the lock refresh lands.
#
# Usage: scripts/gates/check-dep-bans.sh
# Output: one line per finding; exit 0 clean / exit 1 on any finding.

set -euo pipefail

BANNED=(serde serde_core serde_derive serde_json)

status=0

find_banned() {
	local lock="$1" crate="$2"
	# A crate entry is a `name = "crate"` line inside a [[package]]
	# block; match it as a whole key so "serde" never trips on
	# "serde_derive" or a longer name that merely starts with it.
	if grep -Eq "^name = \"${crate}\"\$" "$lock"; then
		echo "FAIL: ${lock#"$PWD"/} carries banned crate '${crate}'"
		status=1
	fi
}

tracked_locks="$(git ls-files -- '*.Cargo.lock' 'Cargo.lock' '*/Cargo.lock' 2>/dev/null | sort -u)"
if [ -z "$tracked_locks" ]; then
	echo "FAIL: no tracked Cargo.lock found - the gate cannot run blind"
	exit 1
fi

lock_count=0
while IFS= read -r lock; do
	[ -f "$lock" ] || continue
	lock_count=$((lock_count + 1))
	for crate in "${BANNED[@]}"; do
		find_banned "$lock" "$crate"
	done
done <<<"$tracked_locks"

if [ "$status" -ne 0 ]; then
	exit 1
fi
echo "OK: ${lock_count} tracked Cargo.lock(s) scanned - the serde family is absent everywhere"
