#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
# SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

set -Eeuo pipefail

readonly REQUIRED_BIN="deno"
readonly VERIFY_CMD=("deno" "task" "verify")

require() {
	command -v "$1" >/dev/null 2>&1 || {
		printf 'error: required command not found: %s\n' "$1" >&2
		exit 127
	}
}

main() {
	require "$REQUIRED_BIN"

	printf '%s\n' \
		'Running deep verification through Deno:' \
		'  format:check -> check -> lint -> test:run -> build'

	"${VERIFY_CMD[@]}"

	printf '%s\n' 'OK: verify passed'
}

main "$@"
