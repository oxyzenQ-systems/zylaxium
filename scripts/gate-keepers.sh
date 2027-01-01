#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2025-2027 rezky_nightky (oxyzenQ)
# SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

#
# ZYLAXIUM GATE-KEEPERS (night-improve-5)
#
# The wholesale non-code lane, the zelynic gate-keepers.sh discipline:
# numbered sections, one concern each, counters that name their skips,
# and one verdict. A partial run can never masquerade as a full one -
# every skipped section is counted and named (a missing tool is a
# named skip, never a silent pass).
#
# The code lane (type-check, lint, tests, build) lives in
# scripts/build.sh check-all and the ci.yml workflow; this lane owns
# everything around the code. Commit-time enforcement rides two
# hooks: .githooks/pre-commit -> scripts/gates/check-commit-gate.sh
# (the fast gates) and .githooks/commit-msg ->
# scripts/gates/check-commit-trailers.sh (the vendor-attribution
# law: a tool vendor's attribution line never rides a commit).
#
# Usage: scripts/gate-keepers.sh [--fix-all]
#
#   --fix-all  the auto-heal lane: gates that can normalize the tree
#              (the documentation disclaimer injector) run their
#              normalizing mode instead of their verifying mode. The
#              plain run is a verifier - it never mutates a byte.

set -uo pipefail

PASS=0
FAIL=0
SKIP=0
FAILED_SECTIONS=()
SKIPPED_SECTIONS=()

# --fix-all: the auto-heal lane (see the usage block above).
FIX_ALL=false
for arg in "$@"; do
        case "$arg" in
        --fix-all) FIX_ALL=true ;;
        *)
                echo "usage: scripts/gate-keepers.sh [--fix-all]" >&2
                exit 2
                ;;
        esac
done

header() { echo ""; echo "=== $1 ==="; }
pass() { PASS=$((PASS + 1)); echo "[OK]   $1"; }
fail() {
        FAIL=$((FAIL + 1))
        FAILED_SECTIONS+=("$1")
        echo "[FAIL] $2"
}
skip() {
        SKIP=$((SKIP + 1))
        SKIPPED_SECTIONS+=("$1")
        echo "[SKIP] $2"
}

# ── [0] commit hooks (self-install) ─────────────────────────────────────────

header "[0] commit hooks (self-install: pre-commit + commit-msg)"
if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
        hooks_path="$(git config --local core.hooksPath 2>/dev/null || true)"
        if [ "$hooks_path" = ".githooks" ]; then
                pass "commit hooks already wired (core.hooksPath=.githooks)"
        else
                if git config --local core.hooksPath .githooks; then
                        pass "commit hooks wired (core.hooksPath=.githooks)"
                else
                        fail "commit hooks" "git config core.hooksPath failed"
                fi
        fi
else
        skip "commit hooks" "not inside a git work tree"
fi

# ── [1] bash -n (syntax) ────────────────────────────────────────────────────

header "[1] bash -n (syntax)"
sh_files="$(find scripts -name '*.sh' -type f 2>/dev/null; echo verify.sh; [ -f .githooks/pre-commit ] && echo .githooks/pre-commit; [ -f .githooks/commit-msg ] && echo .githooks/commit-msg)"
# The list is one path per line by construction; read it into an array so
# every expansion stays quoted (shellcheck SC2086) without losing the
# word-split the loop needs.
readarray -t sh_array <<<"$sh_files"
syn_failed=0
syn_count=0
for f in "${sh_array[@]}"; do
        syn_count=$((syn_count + 1))
        if ! bash -n "$f" 2>/dev/null; then
                echo "       syntax error: $f"
                syn_failed=$((syn_failed + 1))
        fi
done
if [ "$syn_failed" -eq 0 ]; then
        pass "bash -n clean across ${syn_count} script(s)"
else
        fail "bash -n" "${syn_failed} script(s) with syntax errors"
fi

# ── [2] shellcheck ──────────────────────────────────────────────────────────

header "[2] shellcheck"
if command -v shellcheck >/dev/null 2>&1; then
        if shellcheck -x "${sh_array[@]}" 2>/dev/null; then
                pass "shellcheck clean"
        else
                fail "shellcheck" "findings above (run: shellcheck -x <file>)"
        fi
else
        skip "shellcheck" "shellcheck not installed - install it so this section stops skipping"
fi

# ── [3] yamllint ────────────────────────────────────────────────────────────

header "[3] yamllint"
if command -v yamllint >/dev/null 2>&1; then
        if yamllint -c .yamllint --strict .github/ 2>/dev/null; then
                pass "yamllint clean (--strict) across .github/"
        else
                fail "yamllint" "findings above (yamllint -c .yamllint --strict .github/)"
        fi
else
        skip "yamllint" "yamllint not installed - install it so this section stops skipping"
fi

# ── [4] actionlint ──────────────────────────────────────────────────────────

header "[4] actionlint"
if command -v actionlint >/dev/null 2>&1; then
        if actionlint 2>/dev/null; then
                pass "actionlint clean across .github/workflows/"
        else
                fail "actionlint" "findings above (actionlint)"
        fi
else
        skip "actionlint" "actionlint not installed - install it so this section stops skipping"
fi

# ── [5] codespell ───────────────────────────────────────────────────────────

header "[5] codespell"
if command -v codespell >/dev/null 2>&1; then
        if codespell --config .codespellrc . 2>/dev/null; then
                pass "codespell clean (config .codespellrc)"
        else
                fail "codespell" "findings above (codespell --config .codespellrc .)"
        fi
else
        skip "codespell" "codespell not installed - install it so this section stops skipping"
fi

# ── [6] permission guard (644/755) ──────────────────────────────────────────

header "[6] Permission Guard (644/755)"
if bash scripts/gates/check-permissions.sh; then
        pass "file modes 644, executables 755 with shebang parity"
else
        fail "permission guard" "mode violations above (chmod 644 <file>, or add the shebang)"
fi

# ── [7] scripts LOC cap ─────────────────────────────────────────────────────

header "[7] Scripts LOC Cap (1000)"
if bash scripts/gates/check-scripts-loc.sh; then
        pass "scripts/** inside the 1000-line cap"
else
        fail "scripts loc" "over-cap scripts above (split, or the honest # LOC_EXEMPT: IOU)"
fi

# ── [8] dependency ban check ─────────────────────────────────────────────────

# night-independent-5, the zejtron dep-bans seat: the serde family is
# banned from every tracked Cargo.lock (the owner's independence law,
# enforced belt-and-suspenders with the [[bans.deny]] blocks in
# engine/argon2id/deny.toml). Tool-free by design - the read works
# wherever git works, no cargo needed, so the lane can never skip for
# a missing tool.

header "[8] Dependency Ban Check (check-dep-bans.sh)"
if bash scripts/gates/check-dep-bans.sh 2>&1; then
        pass "the serde family is absent from every tracked Cargo.lock"
else
        fail "dependency ban check" "a tracked Cargo.lock carries the serde family above - the ban is the owner's law, remove the dependency"
fi

# ── [8] actions-pin health (the zylaxion engine, night-independent-7) ─────────

header "[9] Actions-Pin Health (strict)"
if BMI_ACTIONS_HEALTH=strict bash scripts/gates/check-actions-pins.sh; then
        pass "every actions pin sits at a 40-hex SHA on its latest release commit (or an honest skip)"
else
        fail "actions pins" "known-stale pins above (heal: bash scripts/gates/check-actions-pins.sh --apply)"
fi

# ── [9] version surfaces ────────────────────────────────────────────────────

header "[10] Version Surfaces"
if command -v deno >/dev/null 2>&1; then
        if deno task audit:version-sync >/dev/null 2>&1; then
                pass "version surfaces in sync (package.json, DORMANT.md, README.md)"
        else
                fail "version surfaces" "disagreement above (deno task audit:version-sync)"
        fi
else
        skip "version surfaces" "Deno not installed - install it so this section stops skipping"
fi

# ── [10] emoji sweep (repo-wide) ────────────────────────────────────────────

header "[11] Emoji Sweep (repo-wide)"
if python3 - <<'PY'
import subprocess
import sys

RANGES = ((0x1F000, 0x1FAFF), (0xFE0F, 0xFE0F), (0x200D, 0x200D))
# Frozen history keeps its emoji: the changelog and the timestamped
# audit records quote the past as it was - the zelynic frozen-history
# skip-set convention.
FROZEN = {"CHANGELOG.md", "docs/AUDIT-2026-08.md"}
out = subprocess.run(
    ["git", "ls-files", "-z", "--cached", "--others", "--exclude-standard"],
    check=True,
    capture_output=True,
).stdout
bad = 0
for path in sorted({x.decode("utf-8", "surrogateescape") for x in out.split(b"\0") if x}):
    if path in FROZEN:
        continue
    try:
        text = open(path, "rb").read().decode("utf-8")
    except (OSError, UnicodeDecodeError):
        continue  # binary by construction
    for lineno, line in enumerate(text.splitlines(), 1):
        hits = [f"U+{ord(c):04X}" for c in line if any(lo <= ord(c) <= hi for lo, hi in RANGES)]
        if hits:
            print(f"FAIL {path}:{lineno} {' '.join(hits)}")
            bad += 1
print("emoji sweep: " + ("FAIL" if bad else "PASS") + f" ({bad} line(s) flagged)")
sys.exit(1 if bad else 0)
PY
then
        pass "no emoji outside frozen history"
else
        fail "emoji sweep" "emoji codepoints above - the CI names and the prose stay plain text"
fi

# ── [11] name-case rule ─────────────────────────────────────────────────────

header "[12] Name-Case Rule (check-name-case.py)"
if [ -f scripts/gates/check-name-case.py ] && command -v python3 >/dev/null 2>&1; then
        if python3 scripts/gates/check-name-case.py 2>&1; then
                pass "the project name is in a legal family everywhere (BRANDING 2.1)"
        else
                fail "name-case" "wrong-case name found (see the file:line:token list above)"
        fi
elif [ ! -f scripts/gates/check-name-case.py ]; then
        skip "name-case" "check-name-case.py not found - skipping"
else
        skip "name-case" "python3 not installed - skipping"
fi

# ── [12] signature assets (BLAKE3) ──────────────────────────────────────

header "[13] Signature Assets (b3sum)"
if command -v b3sum >/dev/null 2>&1 || [ -x "$HOME/.local/bin/b3sum" ]; then
        if bash scripts/gates/check-signature-assets.sh 2>&1; then
                pass "every brand asset matches its recorded BLAKE3 digest"
        else
                fail "signature assets" "digest or inventory mismatch above (refresh the row in the same commit as the bytes)"
        fi
else
        skip "signature assets" "b3sum not installed - install the BLAKE3 CLI so this section stops skipping"
fi

header "[12b] IP Evidence Digests"
if python3 scripts/gates/check-ip-evidence.py; then
        pass "IP evidence matches all three manifests"
else
        fail "IP evidence" "historical evidence digests do not match"
fi

# ── [13] provenance generator (python oracle) ────────────────────────────

header "[14] Provenance Generator (generate-provenance-words.py --check)"
if command -v python3 >/dev/null 2>&1; then
        if python3 scripts/release/generate-provenance-words.py --check 2>&1; then
                pass "committed provenance block matches the generator and the D3 signature verifies (RFC 8032 reference)"
        else
                fail "provenance generator" "the committed constants or the D3 signature drifted - regenerate and paste the block"
        fi
else
        skip "provenance generator" "python3 not installed - install it so this section stops skipping"
fi

# ── [14] rust version sync ──────────────────────────────────────────────

header "[15] Rust Version Sync (check-rust-version-sync.sh)"
if bash scripts/gates/check-rust-version-sync.sh 2>&1; then
        pass "the engine toolchain version agrees across all three surfaces"
else
        fail "rust version sync" "rust-toolchain.toml, Cargo.toml rust-version, and the maintenance workflow disagree above - bump all three in the same change"
fi

# ── [15] Vite CVE-2026-140097 ──────────────────────────────────────────

header "[16] Vite CVE-2026-140097"
if deno task audit:vite-cve; then
        pass "Vite fixed version, lock resolution, and server exposure settings"
else
        fail "Vite CVE-2026-140097" "run deno task audit:vite-cve and fix the findings"
fi

# ── [17] lane family filter tests ──────────────────────────────────────

header "[17] Lane Family Filter Tests (lane-expiry-family-test.sh)"
if bash scripts/tests/lane-expiry-family-test.sh 2>&1; then
        pass "the lane-expiry family predicate, age clock, and comment JSON hold"
else
        fail "lane family filter tests" "bash scripts/tests/lane-expiry-family-test.sh failed - the never-linger law's filter drifted from its proof battery"
fi

# ── [16] documentation disclaimer ──────────────────────────────────────

header "[18] Documentation Disclaimer (inject-disclaimer.sh)"
# The bottom-block law (night-dragon-2S, the zejtron port): every
# living .md carries the stale-data disclaimer as its final block -
# PLACEMENT is the verdict, marker presence never was. A misplaced
# block is relocated, and CHANGELOG.md / docs/archive/ stay frozen
# (the retired-name legacy marker variant is retired with the rebrand).
# --fix-all normalizes; the plain run verifies and points at the
# one-command fix.
if [ "${FIX_ALL}" = true ]; then
        if bash scripts/gates/inject-disclaimer.sh; then
                pass "documentation disclaimer (normalized)"
        else
                fail "documentation disclaimer (auto-fix failed)" "bash scripts/gates/inject-disclaimer.sh failed"
        fi
else
        if bash scripts/gates/inject-disclaimer.sh --check; then
                pass "every living .md carries the bottom disclaimer block"
        else
                fail "documentation disclaimer" "a living .md is missing or carries a misplaced block (run: bash scripts/gates/inject-disclaimer.sh)"
        fi
fi

# ── [18] commit trailer gate (the vendor-attribution law) ───────────────────
# night-cybermaster-1, the zyntralium check-commit-trailers lineage:
# a tool vendor's attribution line never rides a commit. The seat
# runs the gate's fixture matrix first, so a gate broken into
# pass-everything is itself a finding, then scans commits — the tip
# alone by default, or every commit of the push when the CI lane
# hands over TRAILER_GATE_RANGE (the wholesale arm behind the
# .githooks/commit-msg shim, the one that still sees a commit made
# with --no-verify or on an unwired clone).

header "[19] commit trailer gate (check-commit-trailers.sh)"
if [ -f scripts/gates/check-commit-trailers.sh ]; then
        if bash -c 'bash scripts/gates/check-commit-trailers.sh --self-test >/dev/null 2>&1 && bash scripts/gates/check-commit-trailers.sh --check ${TRAILER_GATE_RANGE:+"${TRAILER_GATE_RANGE}"}' 2>&1; then
                pass "no vendor attribution trailer rides a commit (fixture matrix green, commits scanned)"
        else
                fail "commit trailer gate" "a vendor attribution trailer rides a commit, or the fixture matrix broke — see the lines above"
        fi
else
        skip "commit trailer gate" "check-commit-trailers.sh not found"
fi

# ── [19] tracked names (the wall behind .gitignore) ─────────────────────────
# night-cybermaster-1, the zyntralium check-tracked-names lineage:
# .gitignore stops a careless git add; this seat stops the path
# around it (git add -f, a rename, a tool writing into the tree) by
# failing the wholesale run on the tracked path itself, by name. The
# refused classes mirror .gitignore by design; a pattern added there
# joins here in the same change.

header "[20] tracked names (check-tracked-names.sh)"
if [ -f scripts/gates/check-tracked-names.sh ]; then
        if bash scripts/gates/check-tracked-names.sh 2>&1; then
                pass "no secret or junk name is tracked (.gitignore is the first wall, this gate the second)"
        else
                fail "tracked names" "a secret or junk name is tracked — untrack it: git rm --cached <path> (see the list above)"
        fi
else
        skip "tracked names" "check-tracked-names.sh not found"
fi

# ── [20] language discipline (English-only) ──────────────────────────────────
# night-cybermaster-1, the zyntralium check-language lineage: the
# repository is English-only - comments, docs, script text, and
# string literals alike. Two seats: non-Latin scripts and Indonesian
# vocabulary, both exempt only inside self-declaring fixture files
# (the NON_LATIN_FIXTURE marker - the i18n product dictionaries and
# the Unicode-coverage tests declare themselves; the exemption lives
# with the file, never in a hardcoded allowlist).

header "[21] language discipline (check-language.sh)"
if [ -f scripts/gates/check-language.sh ]; then
        if bash scripts/gates/check-language.sh 2>&1; then
                pass "the tree is English-only (non-Latin and Indonesian seats green)"
        else
                fail "language discipline" "non-English content in the tree — see the findings above"
        fi
else
        skip "language discipline" "check-language.sh not found"
fi

# ── summary ─────────────────────────────────────────────────────────────────

echo ""
echo "  Gatekeeper Results: ${PASS} passed, ${FAIL} failed, ${SKIP} skipped"
if [ "${#SKIPPED_SECTIONS[@]}" -gt 0 ]; then
        echo "  skipped sections: ${SKIPPED_SECTIONS[*]}"
fi
if [ "${#FAILED_SECTIONS[@]}" -gt 0 ]; then
        echo "  failed sections:  ${FAILED_SECTIONS[*]}"
fi
echo ""
if [ "$FAIL" -gt 0 ]; then
        echo "COMMIT BLOCKED: ${FAIL} check(s) failed."
        exit 1
fi
echo "All checks passed - safe to commit."
exit 0
