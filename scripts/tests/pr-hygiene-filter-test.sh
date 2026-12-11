#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
# SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial
#
# pr-hygiene jq filter unit tests (night-independent-8, the honest
# proof battery): five synthetic queue shapes against the exact
# filter the sweep carries, plus the comment-JSON construction.
set -uo pipefail

NOW=$(date -u +%s)
PASS=0
FAIL=0

check() {
    local name="$1" expected="$2" got="$3"
    if [ "$expected" = "$got" ]; then
        echo "PASS  $name"
        PASS=$((PASS + 1))
    else
        echo "FAIL  $name  expected=$expected got=$got"
        FAIL=$((FAIL + 1))
    fi
}

filter() {
    # The exact filter from scripts/ci/pr-hygiene.sh, verbatim.
    local expiry_hours="$1" queue="$2"
    local expiry_seconds=$((expiry_hours * 3600))
    printf '%s' "$queue" | jq --argjson now "$NOW" --argjson exp "$expiry_seconds" '
        [.[] | select(
            (.head.ref | test("^chore/(rust-)?deps-[0-9]{4}-[0-9]{2}-[0-9]{2}$"))
            and (($now - (.created_at | sub("\\.[0-9]+Z$"; "Z") | fromdate)) > $exp)
        ) | {number, head_ref: .head.ref, created_at, age_hours: (($now - (.created_at | sub("\\.[0-9]+Z$"; "Z") | fromdate)) / 3600 | floor)}]'
}

old=$(date -u -d '30 hours ago' +%Y-%m-%dT%H:%M:%SZ)
fresh=$(date -u -d '2 hours ago' +%Y-%m-%dT%H:%M:%SZ)

queue="[
  {\"number\": 101, \"head\": {\"ref\": \"chore/deps-2026-12-13\"}, \"created_at\": \"$old\"},
  {\"number\": 102, \"head\": {\"ref\": \"chore/rust-deps-2026-12-13\"}, \"created_at\": \"$old\"},
  {\"number\": 103, \"head\": {\"ref\": \"night-independent-8\"}, \"created_at\": \"$old\"},
  {\"number\": 104, \"head\": {\"ref\": \"chore/deps-2026-12-13\"}, \"created_at\": \"$fresh\"},
  {\"number\": 105, \"head\": {\"ref\": \"dev\"}, \"created_at\": \"$old\"},
  {\"number\": 106, \"head\": {\"ref\": \"chore/deps-typo-2026-13-01\"}, \"created_at\": \"$old\"}
]"

# 1: the old weekly PRs match (24h window) - both namespaces.
got=$(filter 24 "$queue" | jq '[.[].number] | @csv' | tr -d '"')
check "expired weekly PRs closed (both namespaces)" "101,102" "$got"

# 2: the matched refs are exactly the two weekly namespaces.
got=$(filter 24 "$queue" | jq -r '[.[].head_ref] | @csv' | tr -d '"')
check "matched refs are the weekly namespaces" "chore/deps-2026-12-13,chore/rust-deps-2026-12-13" "$got"

# 3: age boundary - expiry 0 closes even a 2-hour-old PR (the
# live-proof shape: expiry_hours=0, window empty).
got=$(filter 0 "$queue" | jq '[.[].number] | @csv' | tr -d '"')
check "zero-hour window sweeps fresh weekly PRs only" "101,102,104" "$got"

# 4: human namespace never matches at any window.
fresh_queue="[{\"number\": 201, \"head\": {\"ref\": \"night-independent-8\"}, \"created_at\": \"$old\"},
  {\"number\": 202, \"head\": {\"ref\": \"feature-x\"}, \"created_at\": \"$old\"}]"
got=$(filter 0 "$fresh_queue" | jq 'length')
check "night-* and named branches untouched" "0" "$got"

# 5: malformed ref shapes (typo date, missing dashes) never match.
typo_queue="[{\"number\": 301, \"head\": {\"ref\": \"chore/deps-typo-2026-13-01\"}, \"created_at\": \"$old\"},
  {\"number\": 302, \"head\": {\"ref\": \"chore/deps\"}, \"created_at\": \"$old\"}]"
got=$(filter 0 "$typo_queue" | jq 'length')
check "typo/malformed namespace never matches" "0" "$got"

# 6: the close-comment JSON construction is valid JSON.
comment="line one (parens) & symbols"
body="{\"body\": $(printf '%s' "$comment" | jq -Rs .)}"
got=$(printf '%s' "$body" | jq -r .body)
check "comment JSON round-trips" "$comment" "$got"

echo ""
echo "passed: $PASS, failed: $FAIL"
[ "$FAIL" -eq 0 ]
