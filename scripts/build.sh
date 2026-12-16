#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
# SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

# Cosmic Dragon gatekeeper — runs the full zylaxium verification gate.
# The one contract (night-stellar-dragon-1): the ci.yml lane runs this
# script itself, and the proof tier table is enforced by
# .github/workflows/proofs.yml (the for-all lane) — so what passes
# locally passes in CI by construction: one enumeration, zero drift.
#
# Usage:
#   ./scripts/build.sh check-all       # full gate (everything CI runs)
#   ./scripts/build.sh check-all -q    # full gate, essentials-only output
#   ./scripts/build.sh quick           # skip slow crypto/history tests (test:fast)
#   ./scripts/build.sh audit           # only the audit-* + format steps
#   ./scripts/build.sh test            # only the vitest test:ci run
#   ./scripts/build.sh build           # only vite build
#
# Exit non-zero if any step fails. Output is streamed.

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

# Resolve Deno from PATH and enforce the .tool-versions pin.
if ! command -v deno >/dev/null 2>&1; then
  pin="$(awk '$1 == "deno" { print $2 }' .tool-versions)"
  echo "error: deno not found. Install Deno ${pin:-unknown} from https://deno.com/." >&2
  exit 1
fi
DENO_BIN="$(command -v deno)"
PINNED_DENO="$(awk '$1 == "deno" { print $2 }' .tool-versions)"
DENO_VERSION="$("$DENO_BIN" --version | sed -n '1s/^deno \([0-9][0-9.]*\).*/\1/p')"
if [ "$DENO_VERSION" != "$PINNED_DENO" ]; then
  echo "error: Deno $DENO_VERSION does not match .tool-versions pin $PINNED_DENO." >&2
  exit 1
fi

# Argument parsing, the zelynic build.sh shape: one command plus the
# optional -q/--quiet flag. An extra positional argument fails loud
# instead of being silently ignored, so a mistyped invocation can
# never quietly run the wrong gate.
MODE=""
QUIET=0
for arg in "$@"; do
  case "$arg" in
    -q|--quiet)
      QUIET=1
      ;;
    "")
      ;;
    *)
      if [ -n "$MODE" ]; then
        echo "error: unexpected extra argument '$arg'. Run './scripts/build.sh help' for usage." >&2
        exit 2
      fi
      MODE="$arg"
      ;;
  esac
done
MODE="${MODE:-check-all}"

# Read the version from package.json (single source of truth) the way
# the zelynic build script reads Cargo.toml: no hardcoded version string
# lives in this file, so a bump can never drift from the banner.
BMI_VERSION="$("$DENO_BIN" eval --allow-read=package.json "console.log(JSON.parse(Deno.readTextFileSync('package.json')).version)")"
readonly BMI_VERSION

# The provenance depth matrix (night-signature-1; masked in
# night-signature-advanced-2, mirroring the cosmostrix scheme): the
# -V/--version surface materializes the masked 64-bit words from
# src/lib/utils/signature.ts through the REAL runtime decoder (deno -
# one implementation, no shell mirror to drift) and prints the
# masterclass report (night-ux-orion-2, the zejtron estate shape):
# Signature, Depth-matrix, Copyright (c) year-range + identity,
# License, Source, and Contact lines with a live
# status=verified/tampered verdict. The identity and the contact
# materialize from the masked layers at render time - the artifact
# bytes hold no identity at rest. The same matrix renders in the
# About rows and is enforced fail-closed by
# scripts/gates/check-signature.ts (BLAKE3-pinned).
sig_report() {
  "$DENO_BIN" eval --allow-read="$ROOT/src" "const { provenanceView, ZYLAXIUM_SIGNATURE_BUILDER, ZYLAXIUM_SIGNATURE_CONTACT, COPYRIGHT_YEAR, LICENSE_LINE, SOURCE_LINE } = await import('${ROOT}/src/lib/utils/signature.ts'); const v = provenanceView(); console.log('Signature: ' + v.manifest); console.log(v.depthLine); console.log('Copyright (c) ' + COPYRIGHT_YEAR + ' ' + ZYLAXIUM_SIGNATURE_BUILDER); console.log('License: ' + LICENSE_LINE); console.log('Source: ' + SOURCE_LINE); console.log('Contact: ' + ZYLAXIUM_SIGNATURE_CONTACT);"
}

run_step() {
  local label="$1"; shift
  if [ "$QUIET" -eq 1 ]; then
    # Quiet mode, the zelynic -q contract: essentials only, per-step
    # OK / FAIL verdict lines, no banners and no streamed step output.
    # A failed step still prints the tail of its log so the failure
    # stays diagnosable without a re-run.
    local log status
    log="$(mktemp)"
    if "$@" >"$log" 2>&1; then
      status=0
      echo "[OK]   $label"
    else
      status=1
      echo "[FAIL] $label"
      tail -n 20 "$log"
    fi
    rm -f "$log"
    [ "$status" -eq 0 ] || exit 1
  else
    echo ""
    echo "=== $label ==="
    "$@"
  fi
}

doctor_ok()   { echo "  │  [OK]   $1"; }
doctor_warn() { echo "  │  [WARN]  $1"; }
doctor_fail() { echo "  │  [FAIL]  $1"; }

show_version() {
  echo "zylaxium build script v${BMI_VERSION} (zylaxium)"
  sig_report
}

doctor() {
  local health=0
  local node_ver node_major deno_ver pinned_deno hooks_path gates workflows

  echo "zylaxium doctor - environment diagnostics"
  echo ""
  echo "  ├─ Version: v${BMI_VERSION} (zylaxium, from package.json)"
  local sig_report_out
  sig_report_out="$(sig_report)"
  echo "  ├─ $(sed -n '1p' <<<"$sig_report_out")"
  echo "  ├─ $(sed -n '2p' <<<"$sig_report_out")"
  echo "  ├─ $(sed -n '3p' <<<"$sig_report_out")"
  echo "  ├─ OS: $(uname -s) $(uname -m), $(nproc 2>/dev/null || echo '?') cores"

  deno_ver="$("$DENO_BIN" --version | sed -n '1s/^deno //p')"
  pinned_deno="$(awk '$1 == "deno" { print $2 }' .tool-versions)"
  if [ "${pinned_deno:-}" = "$deno_ver" ]; then
    doctor_ok "Deno ${deno_ver} matches the .tool-versions pin"
  else
    doctor_fail "Deno ${deno_ver} != .tool-versions pin ${pinned_deno:-<none>}"
    health=1
  fi

  if command -v node >/dev/null 2>&1; then
    node_ver="$(node --version)"
    node_major="${node_ver#v}"
    node_major="${node_major%%.*}"
    if [ "$node_major" -ge 22 ] && [ "$node_major" -lt 27 ]; then
      doctor_ok "Node ${node_ver} inside the engines range (>=22 <27)"
    else
      doctor_fail "Node ${node_ver} outside the engines range (>=22 <27)"
      health=1
    fi
  else
    doctor_warn "Node not on PATH (Deno-only host; the CI lane installs Node from the engines range)"
  fi

  if [ "$(git config user.name 2>/dev/null || true)" != "" ] && [ "$(git config user.email 2>/dev/null || true)" != "" ]; then
    doctor_ok "Git identity: $(git config user.name) <$(git config user.email)>"
  else
    doctor_fail "Git identity not configured (user.name / user.email)"
    health=1
  fi

  hooks_path="$(git config --local core.hooksPath 2>/dev/null || true)"
  if [ "$hooks_path" = ".githooks" ]; then
    doctor_ok "Pre-commit gate wired (core.hooksPath=.githooks)"
  else
    doctor_warn "Pre-commit gate not wired (core.hooksPath='${hooks_path:-unset}') - run ./scripts/setup.sh"
  fi

  gates="$(find scripts/gates -type f 2>/dev/null | wc -l)"
  workflows="$(find .github/workflows -name '*.yml' -type f 2>/dev/null | wc -l)"
  doctor_ok "Gate inventory: ${gates} gate(s) in scripts/gates/, ${workflows} workflow(s) in .github/workflows/"

  echo "  ├─ Surface checks:"
  if deno task audit:version-sync >/dev/null 2>&1; then
    doctor_ok "Version surfaces in sync with package.json v${BMI_VERSION}"
  else
    doctor_fail "Version surfaces disagree with package.json v${BMI_VERSION} (run: deno task audit:version-sync)"
    health=1
  fi
  if bash scripts/gates/check-actions-pins.sh >/tmp/bmi-doctor-pins.log 2>&1; then
    if grep -q "stale pins found" /tmp/bmi-doctor-pins.log; then
      doctor_warn "Actions pins: behind their releases - heal with scripts/gates/check-actions-pins.sh --apply"
    else
      doctor_ok "Actions pins: every version pin is a 40-hex SHA"
    fi
  else
    doctor_fail "Actions pins: gate failed under strict rules"
    health=1
  fi
  rm -f /tmp/bmi-doctor-pins.log

  echo ""
  if [ "$health" -eq 0 ]; then
    echo "[OK] doctor - environment healthy."
  else
    echo "[FAIL] doctor - ${health} failed check(s) above."
  fi
  return "$health"
}

check_all() {
  run_step "format:check"      deno task format:check
  run_step "audit:deps"        deno task audit:deps
  run_step "audit:supply-chain" deno task audit:supply-chain
  run_step "audit:dep-bans"    bash scripts/gates/check-dep-bans.sh
  run_step "audit:loc"         deno task audit:loc
  run_step "audit:scripts-loc" bash scripts/gates/check-scripts-loc.sh
  run_step "audit:headers"     deno task audit:headers
  run_step "audit:proof-manifest" deno task audit:proof-manifest
  run_step "audit:version-sync" deno task audit:version-sync
  run_step "audit:release-ledger" deno task audit:release-ledger
  run_step "audit:branding"    deno task audit:branding
  run_step "audit:signature"   deno task audit:signature
  run_step "audit:pwa-offline" deno task audit:pwa-offline
  run_step "test:deno-audit" deno task test:deno-audit
  run_step "type-check"        deno task check
  run_step "lint"              deno task lint
  run_step "test:ci"           deno task test:ci
  run_step "build"             deno task build
  run_step "audit:artifact"    deno task audit:artifact
}

quick() {
  run_step "format:check"      deno task format:check
  run_step "audit:loc"         deno task audit:loc
  run_step "audit:scripts-loc" bash scripts/gates/check-scripts-loc.sh
  run_step "audit:headers"     deno task audit:headers
  run_step "audit:proof-manifest" deno task audit:proof-manifest
  run_step "audit:version-sync" deno task audit:version-sync
  run_step "audit:release-ledger" deno task audit:release-ledger
  run_step "audit:branding"    deno task audit:branding
  run_step "audit:signature"   deno task audit:signature
  run_step "audit:pwa-offline" deno task audit:pwa-offline
  run_step "type-check"        deno task check
  run_step "lint"              deno task lint
  run_step "test:fast"         deno task test:fast
  run_step "build"             deno task build
  run_step "audit:artifact"    deno task audit:artifact
}

audit_only() {
  run_step "format:check"      deno task format:check
  run_step "audit:deps"        deno task audit:deps
  run_step "audit:supply-chain" deno task audit:supply-chain
  run_step "audit:loc"         deno task audit:loc
  run_step "audit:scripts-loc" bash scripts/gates/check-scripts-loc.sh
  run_step "audit:headers"     deno task audit:headers
  run_step "audit:proof-manifest" deno task audit:proof-manifest
  run_step "audit:version-sync" deno task audit:version-sync
  run_step "audit:release-ledger" deno task audit:release-ledger
  run_step "audit:branding"    deno task audit:branding
  run_step "audit:signature"   deno task audit:signature
  run_step "audit:pwa-offline" deno task audit:pwa-offline
}

test_only() {
  run_step "test:ci"           deno task test:ci
}

build_only() {
  run_step "build"             deno task build
}

case "$MODE" in
  check-all|all) check_all ;;
  quick)         quick ;;
  audit)         audit_only ;;
  test)          test_only ;;
  build)         build_only ;;
  -V|--version|version)
    show_version
    exit 0
    ;;
  doctor)
    doctor
    exit $?
    ;;
  -h|--help|help)
    cat <<'USAGE'
Usage: scripts/build.sh <mode>

Modes:
  check-all  Full CI gate (default). 19 steps: format:check, 13 audits,
             test:deno-audit, type-check, lint, test:ci, build — the
             exact enumeration is the check_all function below.
  quick      Same as check-all but uses test:fast (skips crypto/history-io slow tests).
  audit      Only format:check + 11 audit steps (the audit_only enumeration below).
  test       Only vitest test:ci.
  build      Only vite production build.
  doctor     Environment diagnostics (Deno/Node pins, git identity, hooks,
             version surfaces, actions pins) - zelynic-style tree output.
  -V         Print the script version and the depth signature (the
             version reads live from package.json).

Flags:
  -q, --quiet  Essentials only: per-step OK / FAIL verdict lines, no
               banners or streamed step output (the CI shape). A failed
               step prints the tail of its log.

Example:
  ./scripts/build.sh check-all -q
USAGE
    ;;
  *)
    echo "error: unknown mode '$MODE'. Run './scripts/build.sh help' for usage." >&2
    exit 2
    ;;
esac

echo ""
echo "✓ build.sh $MODE — all steps passed."
