#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2025-2027 rezky_nightky (oxyzenQ)
# SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

#
# ZYLAXIUM SETUP (night-improve-5)
#
# One-command bring-up, the zelynic setup.sh discipline: three phases,
# each must pass, idempotent on re-run.
#   phase 1/3  toolchain - Deno present, matching the .tool-versions pin
#   phase 2/3  dependencies - frozen-lockfile install (what CI enforces)
#   phase 3/3  commit gate wiring - core.hooksPath=.githooks
# It ends with the doctor verdict and the menu.

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

ok() { echo "[OK]   $1"; }
warn() { echo "[WARN] $1"; }
die() {
	echo "[FAIL] $1" >&2
	exit 1
}

echo "zylaxium setup - bring-up in three phases"
echo ""

# ── phase 1/3: toolchain ────────────────────────────────────────────────────

echo "phase 1/3: toolchain"
command -v deno >/dev/null 2>&1 || die "Deno not found. Install the version pinned in .tool-versions."
DENO_VERSION="$(deno --version | awk 'NR == 1 { print $2 }')"
PINNED_DENO="$(awk '$1 == "deno" { print $2 }' .tool-versions)"
if [ "$PINNED_DENO" = "$DENO_VERSION" ]; then
	ok "Deno ${DENO_VERSION} matches the .tool-versions pin"
else
	die "Deno ${DENO_VERSION} does not match .tool-versions pin ${PINNED_DENO:-<none>}"
fi
echo ""

# ── phase 2/3: dependencies ─────────────────────────────────────────────────

echo "phase 2/3: dependencies (frozen lockfile)"
if deno install --frozen; then
	ok "deno install --frozen"
else
	die "the frozen install failed - the lockfile and the registry disagree. Read the error above; fix and re-run ./scripts/setup.sh (idempotent)."
fi
echo ""

# ── phase 3/3: commit gate wiring ───────────────────────────────────────────

echo "phase 3/3: commit gate wiring"
if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
	hooks_path="$(git config --local core.hooksPath 2>/dev/null || true)"
	if [ "$hooks_path" = ".githooks" ]; then
		ok "commit gates already wired (core.hooksPath=.githooks: pre-commit + commit-msg)"
	else
		git config --local core.hooksPath .githooks
		ok "commit gates wired (core.hooksPath=.githooks: pre-commit + commit-msg)"
	fi
else
	die "not inside a git work tree - run this from a clone of the repository."
fi
echo ""

# ── the menu ────────────────────────────────────────────────────────────────

echo "setup complete. The menu:"
echo "  ./scripts/build.sh check-all   full CI gate (the canonical entry point)"
echo "  ./scripts/build.sh quick       the fast lane (test:fast)"
echo "  ./scripts/gate-keepers.sh      the wholesale non-code lane"
echo "  ./scripts/build.sh doctor      environment diagnostics"
echo "  ./scripts/build.sh -V          the version banner"
