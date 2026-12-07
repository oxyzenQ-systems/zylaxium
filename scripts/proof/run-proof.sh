#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
# SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

# Run the runtime proof harness: pin + verify the browser binary, then
# prove the product's runtime claims against the production build.
# Usage: scripts/proof/run-proof.sh [report-path]
set -euo pipefail

cd "$(dirname "$0")/../.."

bash scripts/proof/download-chrome.sh

REPORT_ARGS=()
if [ -n "${1:-}" ]; then
  REPORT_ARGS=(--report "$1")
fi

# The harness runs as a FILE, not a config task: `deno task` resolves
# names from deno.json/package.json only - a path argument dies with
# "Task not found" (the 2026-12-06 scheduled runtime-proof lane failed
# on exactly that). `deno run` with scoped permissions is the honest
# invocation: local file, no remote fetches (the supply-chain gate's
# unpinned-fetch law), CDP bound to loopback only.
exec deno run --allow-read=. --allow-read=/tmp --allow-write=. --allow-write=/tmp --allow-env --allow-run --allow-net=127.0.0.1 --no-prompt scripts/proof/run-proof.ts "${REPORT_ARGS[@]}"
