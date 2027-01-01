#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2025-2027 rezky_nightky (oxyzenQ)
# SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

#
# ZYLAXIUM VERSION MANAGER
#
# The zelynic dev/version-to.sh shape carrying the zylaxium surfaces:
# one command moves every version surface so the surfaces can never
# drift. package.json is the single source of truth (the role Cargo.toml
# plays in zelynic); scripts/build.sh -V and the doctor banner read it
# live, so they auto-derive and need no rewrite here.
#
# Usage:
#   ./scripts/dev/version-to.sh                     # current version + usage
#   ./scripts/dev/version-to.sh v21.9.0             # set an absolute version (v-prefix optional)
#   ./scripts/dev/version-to.sh v80.0.0-night.1     # a pre-release target, same four surfaces
#   ./scripts/dev/version-to.sh patch|minor|major   # bump word from the current version
#   ./scripts/dev/version-to.sh <target> --dry-run  # preview every rewrite, write nothing
#   ./scripts/dev/version-to.sh <target> --commit   # update, then stage + commit the surfaces
# Surfaces updated (the night-improve-3 contracts, unchanged from the
# TypeScript tool this file replaces):
#   package.json  "version" - the source of truth, full X.Y.Z
#   README.md     the "Current release: `vX.Y.Z`" line - full vX.Y.Z
#                 (the display-title, badge-URL and alt-text surfaces of
#                 the old header are probed every run and warn absent -
#                 the README carries none of them today, and a surface
#                 that returns rides the bump without an edit here)
#   DORMANT.md    the "Version: `X.Y.Z`" capsule line - full X.Y.Z
#   CHANGELOG.md  one write (night-cybermaster-2, the owner's call:
#                 the mature zyntralium shape replaced the two-write
#                 splice): the zelynic Released ledger (NIGHT-improve-76
#                 shape) gains the bare "vX.Y.Z" line under the blank
#                 spacer, newest first; created on first use, backfilled
#                 from the repo's v* tags (newest first by tag creation
#                 date). No release section is spliced, no Unreleased
#                 bullet migrates, no history is recomposed into the
#                 file: the ledger is the whole living record since
#                 night-cybermaster-3 retired the frozen splice-era
#                 sections (with the check-release-ledger gate and the
#                 --release-line heal that policed them), and the
#                 floating changelog reads the git truth at both build
#                 and dev time - the ledger line is the only living
#                 surface this script writes
#
# A pre-release target (X.Y.Z-<suffix>, e.g. 80.0.0-night.1) moves the
# same surfaces - the suffix rides every pattern below.
#
# The family law (mclaren-1): every Cargo.toml anywhere in the tree
# whose [package] name belongs to the product family (the package.json
# name and its hyphenated descendants) follows the main version, with
# its committed Cargo.lock entry riding along. Discovery is dynamic -
# a crate added tomorrow anywhere joins on its first bump - and the
# version-sync gate polices the parity on every commit after that, so
# the surfaces can never go stale.
#
# Honest probes, the zelynic NIGHT-hunt-32 rule: a missing file, a
# missing surface, or an already-recorded version warns and writes
# nothing - never claim a write that did not happen. --commit refuses
# an unchanged tree and stages only the four surfaces, so a version
# commit can never smuggle unrelated work in.
#
# Self-contained bash (no Deno or Node): the dev lane runs everywhere
# git runs, the zelynic dev/ convention.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
cd "${SCRIPT_DIR}"

ok()   { printf '  \033[0;32mOK\033[0m %s\n' "$1"; }
same() { printf '  \033[0;36m•\033[0m %s\n' "$1"; }
warn() { printf '  \033[0;33m!\033[0m %s\n' "$1"; }
die()  { printf '\033[0;31mError: %s\033[0m\n' "$1" >&2; exit 1; }

# Read the current version from package.json (single source of truth).
# The first "version" key in the file is the package version - the same
# first-match contract the TypeScript tool's non-global replace owned.
current_version() {
        sed -nE 's/^[[:space:]]*"version"[[:space:]]*:[[:space:]]*"([^"]+)".*/\1/p' package.json 2>/dev/null | head -1 || true
}

validate_version() {
        if [[ ! "$1" =~ ^[0-9]+\.[0-9]+\.[0-9]+(-[A-Za-z0-9.]+)?$ ]]; then
                die "invalid version '$1' - expected X.Y.Z or X.Y.Z-<suffix> (or the patch|minor|major bump words)"
        fi
}

# --- CHANGELOG helpers (the night-log-2 ledger + autofill contract) ---

# The repo's v* tags in the zelynic ledger order: newest first by tag
# creation date. creatordate, not version sort - the ledger records
# when a version shipped, so a pre-release sits below the stable that
# superseded it, wherever version order would rank it.
release_tag_list() {
        git for-each-ref --sort=-creatordate --format='%(refname:short)' 'refs/tags/v*' 2>/dev/null
}

# Strip leading and trailing blank lines, dependency-free - the body
# must land as exactly one blank between the heading and its content.
trim_blank_edges() {
        awk '{ l[NR] = $0 } END { n = NR; while (n > 0 && l[n] == "") n--; s = 1; while (s <= n && l[s] == "") s++; for (i = s; i <= n; i++) print l[i] }'
}

# Print CHANGELOG.md lines [start, end] (end empty = through EOF). An
# inverted range prints nothing - GNU sed prints the start line of an
# inverted range once instead, which would duplicate a heading mid-splice.
sed_lines() {
        if [ -n "${2}" ] && [ "${2}" -ge "${1}" ]; then
                sed -n "${1},${2}p" CHANGELOG.md
        elif [ -z "${2}" ]; then
                sed -n "${1},\$p" CHANGELOG.md
        fi
}

# Append one block to a composition being built on stdout: trim its
# blank edges, then emit it with one leading blank line only when it
# survives the trim - an empty block never leaves a stray blank behind.
emit_block() {
        trim_blank_edges <"$1" >"${TMP_WORK}.piece"
        if [ -s "${TMP_WORK}.piece" ]; then
                printf '\n'
                cat "${TMP_WORK}.piece"
        fi
}

show_usage() {
        printf '\033[0;36mzylaxium version manager\033[0m - the zelynic dev lane shape\n'
        printf '\n'
        printf 'Usage:\n'
        printf '  ./scripts/dev/version-to.sh                     show the current version\n'
        printf '  ./scripts/dev/version-to.sh v<VERSION>          set an absolute version (v-prefix optional)\n'
        printf '  ./scripts/dev/version-to.sh patch|minor|major   bump from the current version\n'
        printf '  ./scripts/dev/version-to.sh <target> --dry-run  preview every rewrite, write nothing\n'
        printf '  ./scripts/dev/version-to.sh <target> --commit   update, then stage + commit the surfaces\n'
        printf '\n'
        printf 'Surfaces: package.json (source of truth), every product-family\n'
        printf 'Cargo.toml + its Cargo.lock (the adaptive family law), README.md\n'
        printf '(vX.Y.Z), DORMANT.md (X.Y.Z), CHANGELOG.md (the Released\n'
        printf 'ledger, one write).\n'
}

TMP_WORK="$(mktemp)"
trap 'rm -f "${TMP_WORK}" "${TMP_WORK}.ledger" "${TMP_WORK}.head" "${TMP_WORK}.stack" "${TMP_WORK}.unrel" "${TMP_WORK}.piece"' EXIT

DRY_RUN=false
COMMIT=false
POSITIONAL=""
for arg in "$@"; do
        case "${arg}" in
        --dry-run) DRY_RUN=true ;;
        --commit | -c) COMMIT=true ;;
        -h | --help)
                show_usage
                exit 0
                ;;
        -*) die "unknown option: ${arg} (run with no arguments for usage)" ;;
        *)
                if [ -n "${POSITIONAL}" ]; then
                        die "unexpected extra argument '${arg}' - exactly one version target is allowed"
                fi
                POSITIONAL="${arg}"
                ;;
        esac
done

if [ "${DRY_RUN}" = true ] && [ "${COMMIT}" = true ]; then
        die "--dry-run and --commit are mutually exclusive - choose one"
fi

# The bare call, the zelynic no-argument shape: show the current
# version and the usage, touch nothing.
if [ -z "${POSITIONAL}" ]; then
        if [ "${DRY_RUN}" = true ] || [ "${COMMIT}" = true ]; then
                die "no version target given (patch|minor|major or X.Y.Z)"
        fi
        [ -f package.json ] || die "package.json not found - run from the repository root"
        CURRENT="$(current_version)"
        [ -n "${CURRENT}" ] || die "cannot read the version from package.json"
        printf 'Current version: \033[0;32mv%s\033[0m (package.json)\n' "${CURRENT}"
        printf '\n'
        show_usage
        exit 0
fi

[ -f package.json ] || die "package.json not found - run from the repository root"
CURRENT="$(current_version)"
[ -n "${CURRENT}" ] || die "cannot read the version from package.json"

case "${POSITIONAL}" in
patch | minor | major)
        # Bump words operate on the numeric core: from a pre-release
        # current (80.0.0-night.1) they produce the next STABLE target
        # (patch -> 80.0.1); pre-release iterations use an absolute
        # target (v80.0.0-night.2).
        IFS='.' read -r major minor patch <<<"${CURRENT%%-*}"
        case "${POSITIONAL}" in
        patch) NEW="${major}.${minor}.$((patch + 1))" ;;
        minor) NEW="${major}.$((minor + 1)).0" ;;
        major) NEW="$((major + 1)).0.0" ;;
        esac
        ;;
*) NEW="${POSITIONAL#v}" ;;
esac
validate_version "${NEW}"

CHANGED=0

printf '\n'
printf '\033[0;36m  zylaxium - Version Manager\033[0m\n'
printf '  Current: %s\n' "${CURRENT}"
printf '  Target:  %s\n' "${NEW}"
if [ "${DRY_RUN}" = true ]; then
        printf '  Mode:    \033[0;33mDRY RUN\033[0m\n'
fi
printf '\n'

if [ "${CURRENT}" = "${NEW}" ]; then
        printf '  package.json already carries the target version; syncing the display surfaces.\n'
        printf '\n'
fi

# --- package.json (source of truth) ---
# The first "version" key moves; dependency entries and every other
# line pass through untouched. awk keeps the original spacing and the
# trailing comma exactly as prettier formatted them.
cp package.json "${TMP_WORK}"
awk -v ver="${NEW}" 'BEGIN { done = 0 }
        !done && /^[[:space:]]*"version"[[:space:]]*:[[:space:]]*"[0-9]+\.[0-9]+\.[0-9]+(-[A-Za-z0-9.]+)?"/ {
                sub(/"[0-9]+\.[0-9]+\.[0-9]+(-[A-Za-z0-9.]+)?"/, "\"" ver "\"")
                done = 1
        }
        { print }
' package.json >"${TMP_WORK}"
if cmp -s package.json "${TMP_WORK}"; then
        same "package.json - already at ${NEW}"
elif [ "${DRY_RUN}" = true ]; then
        CHANGED=1
        same "package.json - would set ${NEW} (dry run)"
else
        cp "${TMP_WORK}" package.json
        CHANGED=1
        ok "package.json - version ${NEW} (source of truth)"
fi

# Keep the PWA manifest version aligned with the package version.
if [ "$DRY_RUN" != true ]; then
        sed -i -E 's|("version": ")[^"]+|\1'"$NEW"'|' static/manifest.json
fi

# --- the product family Cargo.toml (the adaptive crates, mclaren-1) ---
# Every Cargo.toml anywhere in the tree whose [package] name belongs to
# the product family follows the main version - the zero-stale law. The
# family is the package.json name and its hyphenated descendants
# (zylaxium -> zylaxium-argon2id, zylaxium-whatever): the
# prefix is read live, so the same script serves any project it sits in,
# and the discovery is dynamic - find, no hardcoded list - so a crate
# added tomorrow in any directory joins the contract on its first bump;
# the version-sync gate (scripts/gates/check-version-sync.ts,
# src/lib/utils/version-family.ts) polices it on every commit after
# that. Only the [package] version moves: dependency version lines are
# exact-pinned by the supply-chain law and never touched, and
# rust-version stays the toolchain floor's own surface
# (check-rust-version-sync.sh owns it).
family_manifests() {
        find . -name Cargo.toml -type f \
                -not -path './node_modules/*' \
                -not -path './.git/*' \
                -not -path './.*/*' \
                -not -path '*/target/*' | sort
}

# The one string field requested out of the first [package] section of
# a manifest ("name" or "version"): dependency tables and every other
# section never read here.
manifest_field() {
        awk -v field="$2" '
                /^\[/ { inpkg = ($0 == "[package]") }
                inpkg && !done && $0 ~ "^" field "[[:space:]]*=" {
                        line = $0
                        sub("^[^\"]*\"", "", line)
                        sub("\"[[:space:]]*$", "", line)
                        print line
                        done = 1
                }
        ' "$1"
}

FAMILY_PREFIX="$(sed -nE 's/^[[:space:]]*"name"[[:space:]]*:[[:space:]]*"([^"]+)".*/\1/p' package.json | head -1)"
[ -n "${FAMILY_PREFIX}" ] || die "cannot read the package name from package.json"

for manifest in $(family_manifests); do
        CRATE="$(manifest_field "${manifest}" name)"
        if [ -z "${CRATE}" ]; then
                warn "${manifest} - no [package] name found, nothing to write"
                continue
        fi
        case "${CRATE}" in
        "${FAMILY_PREFIX}" | "${FAMILY_PREFIX}"-*) ;;
        *)
                same "${manifest} - ${CRATE} is not family, skipped"
                continue
                ;;
        esac
        CRATE_VERSION="$(manifest_field "${manifest}" version)"
        if [ -z "${CRATE_VERSION}" ]; then
                warn "${manifest} - ${CRATE} carries no [package] version, nothing to write"
                continue
        fi
        awk -v ver="${NEW}" '
                /^\[/ { inpkg = ($0 == "[package]") }
                inpkg && !done && /^version[[:space:]]*=/ {
                        sub(/"[^"]*"/, "\"" ver "\"")
                        done = 1
                }
                { print }
        ' "${manifest}" >"${TMP_WORK}"
        if cmp -s "${manifest}" "${TMP_WORK}"; then
                same "${manifest} - ${CRATE} already at ${NEW}"
        elif [ "${DRY_RUN}" = true ]; then
                CHANGED=1
                same "${manifest} - would set ${CRATE} to ${NEW} (dry run)"
        else
                cp "${TMP_WORK}" "${manifest}"
                CHANGED=1
                ok "${manifest} - ${CRATE} version ${NEW}"
        fi
        # The committed lock rides its manifest: a lock saying an older
        # version than the manifest is exactly the staleness the law
        # removes. The exact name-line match owns the crate's own
        # [[package]] entry; dependency entries never move.
        LOCK_FILE="$(dirname "${manifest}")/Cargo.lock"
        if [ ! -f "${LOCK_FILE}" ]; then
                warn "${LOCK_FILE} - absent, cargo writes one on the next build"
        elif ! grep -q "^name = \"${CRATE}\"$" "${LOCK_FILE}"; then
                warn "${LOCK_FILE} - no [[package]] entry for ${CRATE}, nothing to sync"
        else
                awk -v crate="${CRATE}" -v ver="${NEW}" '
                        !done && $0 == "name = \"" crate "\"" { own = 1; print; next }
                        own && /^version[[:space:]]*=/ {
                                sub(/"[^"]*"/, "\"" ver "\"")
                                own = 0
                                done = 1
                        }
                        { print }
                ' "${LOCK_FILE}" >"${TMP_WORK}"
                if cmp -s "${LOCK_FILE}" "${TMP_WORK}"; then
                        same "${LOCK_FILE} - ${CRATE} already at ${NEW}"
                elif [ "${DRY_RUN}" = true ]; then
                        CHANGED=1
                        same "${LOCK_FILE} - would set ${CRATE} to ${NEW} (dry run)"
                else
                        cp "${TMP_WORK}" "${LOCK_FILE}"
                        CHANGED=1
                        ok "${LOCK_FILE} - ${CRATE} version ${NEW}"
                fi
        fi
done

# --- README.md (the probed display surfaces, short vX.Y) ---
# Probed first, the NIGHT-hunt-32 rule: a surface that is absent warns
# instead of claiming a rewrite that never happened.
if [ ! -f README.md ]; then
        warn "README.md - file absent, nothing to write"
else
        EXPR=()
        FOUND=0
        if grep -qE "Current release: \`v[0-9]+\.[0-9]+(\.[0-9]+)?(-[A-Za-z0-9.]+)?\`" README.md; then
                FOUND=$((FOUND + 1))
                EXPR+=(-e "s/Current release: \`v[0-9]+\.[0-9]+(\.[0-9]+)?(-[A-Za-z0-9.]+)?\`/Current release: \`v${NEW}\`/g")
        else
                warn "README.md current-release line - surface absent, nothing to rewrite"
        fi
        if grep -qE 'zylaxium \(zbmi\) v[0-9]+\.[0-9]+(\.[0-9]+)?(-[A-Za-z0-9.]+)?' README.md; then
                FOUND=$((FOUND + 1))
                EXPR+=(-e "s/zylaxium \(zbmi\) v[0-9]+\.[0-9]+(\.[0-9]+)?(-[A-Za-z0-9.]+)?/zylaxium (zbmi) v${NEW}/g")
        else
                warn "README.md display title - surface absent, nothing to rewrite"
        fi
        if grep -qE 'badge/version-v[0-9]+\.[0-9]+(\.[0-9]+)?(-[A-Za-z0-9.]+)?-' README.md; then
                FOUND=$((FOUND + 1))
                EXPR+=(-e "s/badge\/version-v[0-9]+\.[0-9]+(\.[0-9]+)?(-[A-Za-z0-9.]+)?-/badge\/version-v${NEW}-/g")
        else
                warn "README.md version badge - surface absent, nothing to rewrite"
        fi
        if grep -qE 'alt="Version v[0-9]+\.[0-9]+(\.[0-9]+)?(-[A-Za-z0-9.]+)?"' README.md; then
                FOUND=$((FOUND + 1))
                EXPR+=(-e "s/alt=\"Version v[0-9]+\.[0-9]+(\.[0-9]+)?(-[A-Za-z0-9.]+)?\"/alt=\"Version v${NEW}\"/g")
        else
                warn "README.md badge alt text - surface absent, nothing to rewrite"
        fi
        if [ "${FOUND}" -eq 0 ]; then
                warn "README.md - no version surface found, nothing to rewrite"
        else
                cp README.md "${TMP_WORK}"
                sed -E -i "${EXPR[@]}" "${TMP_WORK}"
                if cmp -s README.md "${TMP_WORK}"; then
                        same "README.md - all ${FOUND} present surface(s) already current"
                elif [ "${DRY_RUN}" = true ]; then
                        CHANGED=1
                        same "README.md - would rewrite ${FOUND} surface(s) to v${NEW} (dry run)"
                else
                        cp "${TMP_WORK}" README.md
                        CHANGED=1
                        ok "README.md - ${FOUND} surface(s) rewritten to v${NEW}"
                fi
        fi
fi

# --- DORMANT.md (the maintenance capsule, full X.Y.Z) ---
if [ ! -f DORMANT.md ]; then
        warn "DORMANT.md - file absent, nothing to write"
elif ! grep -qE "Version: \`[0-9]+\.[0-9]+\.[0-9]+(-[A-Za-z0-9.]+)?\`" DORMANT.md; then
        warn "DORMANT.md - no Version capsule line found, nothing to write"
else
        cp DORMANT.md "${TMP_WORK}"
        sed -E -i "s/Version: \`[0-9]+\.[0-9]+\.[0-9]+(-[A-Za-z0-9.]+)?\`/Version: \`${NEW}\`/g" "${TMP_WORK}"
        if cmp -s DORMANT.md "${TMP_WORK}"; then
                same "DORMANT.md - capsule already at ${NEW}"
        elif [ "${DRY_RUN}" = true ]; then
                CHANGED=1
                same "DORMANT.md - would set the capsule to ${NEW} (dry run)"
        else
                cp "${TMP_WORK}" DORMANT.md
                CHANGED=1
                ok "DORMANT.md - capsule version ${NEW}"
        fi
fi

# --- CHANGELOG.md (the Released ledger, the zyntralium shape) ---
# One write, one command (night-cybermaster-2, the owner's call: the
# mature sibling zyntralium shape replaced the two-write splice). The
# "## [Released]" ledger gains the bare "vX.Y.Z" line under the blank
# spacer, newest first (NIGHT-improve-76); created on first use with a
# backfill from the repo's v* tags - spliced in after the header prose,
# never rebuilt from the anchor down (the night-log-3 fix: that rebuild
# used to eat the header). Nothing else moves: no release section is
# spliced, no Unreleased bullet migrates, no history is recomposed into
# the file - the ledger is the whole living record since
# night-cybermaster-3 retired the frozen splice-era sections (with the
# check-release-ledger gate and the --release-line heal that policed
# them), and the floating changelog reads the git truth at both build
# and dev time - the ledger line is the only living surface this
# script writes.
if [ ! -f CHANGELOG.md ]; then
        warn "CHANGELOG.md - file absent, nothing to write"
elif grep -qxF "v${NEW}" CHANGELOG.md; then
        same "CHANGELOG.md ledger - v${NEW} already recorded, nothing to write"
elif grep -q '^## \[Released\]$' CHANGELOG.md; then
        if [ -z "$(sed -n '/^## \[Released\]$/{n;p;}' CHANGELOG.md)" ]; then
                awk -v ver="v${NEW}" '
                        /^## \[Released\]$/ && !done {
                                print
                                getline spacer
                                print spacer
                                print ver
                                done = 1
                                next
                        }
                        { print }
                ' CHANGELOG.md >"${TMP_WORK}"
                if [ "${DRY_RUN}" = true ]; then
                        CHANGED=1
                        same "CHANGELOG.md ledger - would splice v${NEW} (## [Released], newest first) (dry run)"
                else
                        mv "${TMP_WORK}" CHANGELOG.md
                        CHANGED=1
                        ok "CHANGELOG.md ledger - v${NEW} recorded (## [Released], newest first)"
                fi
        else
                warn "CHANGELOG.md ledger - unexpected ## [Released] shape (no blank spacer under the heading), nothing to write"
        fi
elif grep -q '^## \[Unreleased\]$' CHANGELOG.md; then
        # First use: restructure into the canonical shape as the ledger
        # lands. The header prose (everything above the released stack,
        # --- separator included) stays untouched; the "## [Released]"
        # ledger slots in right after it, backfilled from the repo's v*
        # tags (newest first by tag creation date), the new version on
        # top; and "## [Unreleased]" moves to the bottom of the file
        # with its body intact - the owner's draft area, never touched
        # by the bump.
        REL1="$(awk '/^## \[Unreleased\]$/ { next } !r && /^## \[/ { r = NR } END { print r }' CHANGELOG.md)"
        ANCH="$(awk '/^## \[Unreleased\]$/ { print NR; exit }' CHANGELOG.md)"
        UNREL_END="$(awk -v a="${ANCH}" '
                NR > a && /^## \[/ && !f { print NR - 1; f = 1; exit }
                END { if (!f) print NR }
        ' CHANGELOG.md)"
        if [ -z "${REL1}" ] || [ "${ANCH}" -lt "${REL1}" ]; then
                # legacy shape: the anchor sits above the released
                # stack (or there is no release section at all)
                sed_lines 1 "$((ANCH - 1))" >"${TMP_WORK}.head"
                sed_lines "${ANCH}" "${UNREL_END}" >"${TMP_WORK}.unrel"
                sed_lines "$((UNREL_END + 1))" "" >"${TMP_WORK}.stack"
        else
                # the anchor already sits below the released stack
                sed_lines 1 "$((REL1 - 1))" >"${TMP_WORK}.head"
                sed_lines "${REL1}" "$((ANCH - 1))" >"${TMP_WORK}.stack"
                sed_lines "${ANCH}" "${UNREL_END}" >"${TMP_WORK}.unrel"
        fi
        {
                trim_blank_edges <"${TMP_WORK}.head" >"${TMP_WORK}.piece"
                if [ -s "${TMP_WORK}.piece" ]; then
                        cat "${TMP_WORK}.piece"
                        printf '\n'
                fi
                printf '## [Released]\n\n'
                printf 'v%s\n' "${NEW}"
                release_tag_list
                emit_block "${TMP_WORK}.stack"
                emit_block "${TMP_WORK}.unrel"
        } >"${TMP_WORK}.ledger"
        if [ "${DRY_RUN}" = true ]; then
                CHANGED=1
                same "CHANGELOG.md ledger - would create ## [Released] after the header prose, backfilled from the v* tags, and relocate ## [Unreleased] to the bottom (dry run)"
        else
                mv "${TMP_WORK}.ledger" CHANGELOG.md
                CHANGED=1
                ok "CHANGELOG.md ledger - ## [Released] created after the header prose, backfilled from the v* tags, v${NEW} on top; ## [Unreleased] relocated to the bottom"
        fi
        TAGN="$(release_tag_list | wc -l)"
        if [ "${TAGN}" -lt 2 ]; then
                warn "ledger backfilled from ${TAGN} local v* tag(s) - run 'git fetch --tags origin' and top the ledger up by hand if this looks short"
        fi
else
        warn "CHANGELOG.md - neither a ## [Released] ledger nor a ## [Unreleased] anchor found, nothing to write"
fi
printf '\n'
if [ "${CHANGED}" -eq 0 ]; then
        printf '\033[0;33mAlready at v%s, nothing to change.\033[0m\n' "${NEW}"
        exit 0
fi

if [ "${DRY_RUN}" = true ]; then
        printf '\033[0;32mPreview: %s -> v%s - nothing written.\033[0m\n' "${CURRENT}" "${NEW}"
        printf '\n'
        exit 0
fi

printf '\033[0;32mVersion updated to v%s.\033[0m\n' "${NEW}"

# --- format hygiene (night-cafe-7b): the bump normalizes its own output.
# The splice copies commit messages verbatim, and GPG-signed release
# commits carry gpg verification lines whose column alignment rides
# multi-space runs into the ledger. Prettier collapses those runs inside
# markdown text, so an unnormalized ledger fails format:check on the
# first CI run after every signed release - CI #695 before v80.5.3, then
# CI #719 after v80.5.5. The writes above now land prettier-clean: run
# --write, then --check fail-closed so a splice that cannot be
# normalized stops at bump time, on the local machine, before any push.
PRETTIER_BIN=""
if [ -x node_modules/.bin/prettier ]; then
        PRETTIER_BIN="node_modules/.bin/prettier"
elif command -v prettier >/dev/null 2>&1; then
        PRETTIER_BIN="prettier"
fi
if [ -z "${PRETTIER_BIN}" ]; then
        warn "prettier unavailable - run 'deno task format' before committing"
elif "${PRETTIER_BIN}" --write CHANGELOG.md >/dev/null 2>&1; then
        if "${PRETTIER_BIN}" --check CHANGELOG.md >/dev/null 2>&1; then
                ok "CHANGELOG.md - prettier clean (bump output normalized in place)"
        else
                die "CHANGELOG.md - still not prettier clean after --write; fix by hand before committing"
        fi
else
        die "CHANGELOG.md - prettier --write failed; run 'deno task format' before committing"
fi

printf 'next: git add package.json README.md DORMANT.md CHANGELOG.md + the family Cargo.toml surfaces && git commit\n'

# --- --commit (the zelynic auto-commit shape) ---
# Stages exactly the version surfaces - the four static ones plus every
# discovered family Cargo.toml and its sibling lock that is TRACKED and
# carries a change - refuses an unchanged tree, and commits with the
# .github/RELEASE.md message convention. An untracked manifest is never
# swept in: a brand-new crate first lands through the owner's own work
# commit, and only then rides the bump (the same anti-smuggling law the
# four-surface staging always had). The repo's pre-commit gate
# (scripts/gates/check-commit-gate.sh) still runs on the commit - a
# version bump rides the same gates as everything else.
if [ "${COMMIT}" = true ]; then
        if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
                die "--commit refused: not inside a git work tree"
        fi
        for surface in package.json static/manifest.json README.md DORMANT.md CHANGELOG.md; do
                if [ -f "${surface}" ]; then
                        git add "${surface}"
                fi
        done
        while IFS= read -r manifest; do
                rel="${manifest#./}"
                for surface in "${rel}" "$(dirname "${rel}")/Cargo.lock"; do
                        if git ls-files --error-unmatch "${surface}" >/dev/null 2>&1; then
                                git add "${surface}"
                        fi
                done
        done < <(family_manifests)
        if git diff --cached --quiet; then
                warn "nothing staged - the surfaces carry no change to commit"
                exit 0
        fi
        git commit -m "chore: prepare for release v${NEW}"
        ok "Committed: chore: prepare for release v${NEW}"
fi
