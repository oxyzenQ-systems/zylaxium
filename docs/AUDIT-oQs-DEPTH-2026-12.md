<!--
  SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
  SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial
-->

# The night-oQs-1 Depth Audit (2026-12-31)

The infra-and-sharpest-skill depth audit: five categories, every
verdict mapped to evidence you can re-run, every fix proven not
claimed, every skip carrying its why. Scope: the whole tree at
`72ea14a` (the session's base), with fixes landing as the audit
walked. Method: surgical reads of the security-bearing surfaces,
grep-classified sweeps for the rest, and the repo's own gates as
the re-verification commands.

## The fixes this audit landed

Three commits, each with its proof in the body and the gates green:

1. **The interrupted actions-pin heal completed** (`840714a`). A
   previous session's `check-actions-pins.sh --apply` healed two
   drifted pins but died between apply and commit, leaving a torn
   working tree that survived a sandbox recycle. Both healed SHAs
   were verified against upstream refs before landing (git
   ls-remote, the wire protocol): codeql-action `536ab0c` is the
   v4.39.7 tag's commit (a patch heal from v4.39.6), and
   softprops/action-gh-release `4b16ca3` is the v3.1.1 tag's commit
   (a minor heal; the old SHA was already v3.0.6's commit under a
   stale v3.0.5 comment). The version comments follow the SHAs. The
   engine re-verified cold: all 64 pins current, strict seat exit 0.
   **The process hazard goes on record**: `--apply` heals without
   committing, so the heal and its commit are one unit of work in
   practice — an interrupted maintainer seat leaves a torn tree.
2. **Staging hygiene at the wasm boundary** (`227698f`). The one
   real security finding of the audit (category 4 below): the
   derived-key and decrypted-plaintext output regions were freed
   plain. Fixed at exactly two seats, proven with a recording-fake
   test that was red-teamed (sabotaged wipe → test fails; restored
   → 28/28).
3. **Async failure hygiene** (`1441aa6`). Two fire-and-forget fill
   paths rejected into nobody's hands (lazy-load chunk imports, the
   service worker's runtime cache put). Both close with the house
   degradation law (the warnDev shape); the ContinuityBanner seat
   was traced and deliberately left alone — see category 1.

## 1. Stability & Crash — green, two seats fixed

- **Read-path law holds**: zero throws in the read-path modules
  (`bmi-history.ts`, `storage.ts` read seats — the never-throws
  contracts are documented at the function heads and pinned by the
  batteries). The 19 throw sites in `kdf-wasm-engine.ts` are the
  fail-closed engine validation surface — the correct seat for
  throwing, with the loader degrading to the pure-JS fallback.
- **Every promise chain classified by failure ownership**. Two
  unowned seats found and fixed (commit 3). One candidate traced
  and cleared: `ContinuityBanner` consumes
  `auditLedgerContinuity()`'s documented never-throws contract
  without a catch — the reachable path was verified race-free (the
  keyed-mode attestation-key check and the chain computation sit in
  the same microtask; no lock can interleave), and a defensive
  catch against a contract the module's law and tests pin would be
  over-engineering.
- **Stress surface**: the crash hunt rides the existing proof
  architecture rather than a new harness — the 882-test battery,
  the runtime-proof lane (headless Chrome, PROVEN 19/19), the
  atomicity/durability pins, and the crypto abuse fixtures
  (poisoned JSON, `1e999` literals, mid-write aborts). All green on
  this session's pushes. No new crash path found.

## 2. Code Hygiene (dragon hunt) — peak, prior verdict re-verified

The mechanical sweep flagged 67 export candidates; hand
decomposition resolved every one into a recorded class:

- self-used exports (the "harmless export keyword" class the
  depth-gems audit recorded, e.g. `computeBmi`, `startSpan`,
  `buildHistorySignature`, `prefetchOnIdle` — used inside their own
  modules);
- test-pinned constants and entry points (the battery-invariant
  class — KDF caps/floors, `restoreLatestBackup` as the recorded
  dormant-by-design restore surface);
- types consumed through `import type` and the test batteries;
- build-time consumers at the repo root (`git-changelog.ts` is
  `vite.config.ts`'s build engine behind the
  `virtual:changelog-latest` module — a pathspec artifact in the
  sweep's second pass, not a dormant module).

**Verdict: no zombie, stale, duplicate, or redundant code** — the
depth-gems finding re-verified, not re-flagged.

## 3. Optimization — peak for the scale envelope

`readBmiHistory()` rides the storage escalator's in-memory cache
(innovation 1), so the filter+sort per read is sub-millisecond at
the 10,000-record bound. The hot path that matters is the KDF, and
it ships as the wasm engine at ~12x over pure JS (bench receipt in
the night-cybermaster-1 record; the 1.101.0 rebuild held the
claim). The CSS-fat and fair-peer benches are recorded green in the
hadal audits. No profiling evidence points at a hot path worth
micro-optimizing; the new wipe adds a 32-byte-to-~3KB fill per
derivation/seal call — nanoseconds against a ~200 ms derivation.
**Skip: nothing to optimize without inventing work.**

## 4. Security Hardening — bank-grade posture verified, one real gap closed

Every surface re-verified with reads and greps, not trust:

- **XSS**: zero `innerHTML`/`eval`/`new Function` in shipped code;
  all 12 `{@html}` sinks take static i18n dictionary keys; the only
  interpolating about-key renders as plain text and is fed the
  local build's version — the remote upstream value never reaches a
  `t()` param.
- **SSRF**: `/api/upstream-check` hardcodes both upstream URLs (the
  owner's own repo), bounds them with a 4 s abort, degrades any
  shape surprise to null, and its edge-cache contract
  (300 s fresh / 30 s degraded + stale-while-revalidate) is
  thundering-herd-proof. No user input reaches a fetch target.
- **CSP and headers**: the full enterprise stack (default-src
  'self', object-src 'none', frame-ancestors 'none', base-uri and
  form-action 'self', wildcard-free img-src, connect-src limited to
  same-origin + the insights host, HSTS preload, COOP/CORP/COEP,
  Permissions-Policy all-off, nosniff, DENY). The one softness is
  `script-src 'unsafe-inline'`, documented in-file as the SvelteKit
  hydration platform constraint; a nonce retrofit is a
  platform-level change deferred with that record, and the app's
  near-zero XSS sink surface is the compensating control.
- **Import DoS**: 10,000-record and 5 MB caps enforced at the import
  gate with structured error codes; validation bounds (`INPUT_LIMITS`,
  timestamp skew, 3-digit age cap) reject what this app can never
  produce.
- **The wasm ABI boundary (the sharpest-skill pass)**: every unsafe
  function audited against its Safety contract — null/len validated
  before any deref, alloc/free pairing exact (`with_capacity`/len-0
  `from_raw_parts`), volatile zeroization of every secret input the
  engine owns, the single-threaded `Sync` justification sound, the
  slot kinds fail-closed against cross-use, the failed-open output
  wiped. **The one real gap was host-side**: the derived-key and
  decrypted-plaintext outputs (the only two regions only the host
  can wipe) were freed plain — fixed, proven with the
  recording-fake test, red-teamed (commit 2). Ciphertext, tags,
  salt, nonce and aad die plain by design; the fix's comment
  records that boundary.
- **Egress inventory**: exactly three client-side network surfaces
  (same-origin update check, the server-side hardcoded GitHub reads,
  the service worker's same-origin serving) — no WebSocket, no
  sendBeacon, no XHR, no remote importScripts. The privacy claim
  holds.
- **Secrets and supply chain**: the tracked-names gate and the
  gitignore walls are green; the dependency audit passes with one
  reasoned, expiring allowlist entry; the serde-ban and cargo-deny
  walls stand.

## 5. LTS Stability & scale — peak, and an honest non-goal

- **LTS**: the dormant-mode story is the strongest part of the tree
  — the wake-up checklist (DORMANT.md), the five-surface toolchain
  pin (Rust 1.101.0 everywhere, version-sync gate fail-closed), the
  pinned gate tools, the wholesale lane that self-installs its own
  wiring. The one hidden failure mode this session exposed — the
  interrupted `--apply` leaving a torn tree — is now on record with
  its fix landed.
- **Supermassive ultra scale**: a non-goal by product identity, not
  a gap. The never-be charter fixes the scale envelope: single
  user, single device, no server, no sync — the 10,000-record bound
  and the 5 MB import cap ARE the scale law, enforced at the gate.
  An ultra-scale audit would be auditing a different product.
  **Skip, by charter.**

## The re-issued pass (same day, second session) — verified, not trusted

The owner re-issued the ask with one instruction: prove the previous
pass is precision, not gimmick. Every claim above was re-run against
the tree at `bbeb50c` before anything was changed; three gaps were
found and closed as their own commits.

1. **The trailer gate is real.** Fixture matrix green; the eight
   commits of this repository's history that carry a vendor
   attribution line (three of 2026-04-08 with a vendor-domain address,
   five of 2026-05 with the Copilot Autofix co-author name) reject
   when replayed through the gate; a planted commit is rejected by
   the hook with HEAD unchanged; and the gate rejected this session's
   own first attempt at its second commit because the message quoted
   the vendor address in prose — the address rule bites on real
   commits, not only on fixtures. **For the owner's decision:** those
   eight historical commits are not rewritten here (the ruleset blocks
   force pushes and the owner's law forbids it); the gate denies every
   one of their shapes today. A white-hat probe found five
   address-less shapes the name rule passed (a whitespace run or an
   invisible character inside the vendor name, and the bare vendor
   dot-ai name) — closed in `8d72597`, proven by the four new fixtures
   under the default, C, and C.UTF-8 locales.
2. **The junk wall did not mirror .gitignore** despite saying so:
   fourteen ignored classes were absent from the tracked-names gate
   and five in-tree CI staging seats were in neither wall
   (maintenance.yml's `.auto-update`, release.yml's `payload/`,
   `signatures/` and the release archive, runtime-proof.yml's two root
   outputs). Closed in `3eb61c6`: fourteen planted tracked paths are
   each named, two negative controls are not.
3. **The gate-keepers section labels had drifted** (two `[8]`, two
   `[13]`, `[17]` before `[16]`), so "section 13" named two gates.
   Renumbered in file order in `1e9d0d9`; the two living references
   follow, the dated records keep their day's numbers.

Re-verified at peak, nothing to change: the three Rust surfaces agree
on 1.101.0 and the artifact chain rebuilt independently on the pinned
toolchain (fresh build == recorded digest == embedded bytes, 68003
bytes); the Build Law holds on the plain-rustc route (a planted dead
function fails the build) and clippy-driver runs clean over
`--all-targets` on both the host and wasm32 targets; the GitHub
release page is the platform's native notes (`generate_release_notes`
with no body override and no post-edit); the Node runtime pin agrees
across engines, .tool-versions, CI and the deployment config.

Skipped by identity, with the why: a kernel 7.4 witness lane would
boot a kernel under a product that has no kernel-facing surface — no
eBPF program, no kernel interface of its own; it runs inside a browser
and a hosted serverless runtime — so the lane would prove the runner,
not the product. kernel.org on this day lists 7.4 as mainline with 7.5
unreleased, and the 7.4 family witness lives in the estate's
kernel-facing repositories. The CLI surface parity ask (help, version,
update check, doctor) has no seat here: zylaxium ships no binary, and
its scripts carry their own menu (`./scripts/build.sh doctor`, `-V`).
The prebuilt-directory ask has no seat either: there is no eBPF
program, and the committed prebuilt is the embedded wasm module whose
provenance lane is its manifest.

## Re-verification

```bash
./scripts/build.sh check-all -q        # the full chain (CI owns the heavy lanes)
bash scripts/gate-keepers.sh           # the wholesale non-code lane
bash scripts/gates/check-actions-pins.sh  # the pin health table (strict-safe)
bash scripts/gates/check-commit-trailers.sh --self-test  # the trailer fixture matrix
bash scripts/ci/wasm-provenance.sh     # the artifact chain: rebuild == embedded
deno task test:ci kdf-wasm             # the wasm battery incl. the hygiene proof
```

The trailer-gate live proof was re-run this session: a probe commit
carrying a vendor co-author line is rejected by the `commit-msg`
gate with HEAD unchanged — the enforcement is real, not claimed.

<!-- zylaxium-disclaimer -->
<!--
  Documentation Disclaimer — read before relying on any data point.

  This document may contain stale data, hardcoded counts, or outdated
  file paths and symbol names. Maintainers update source code but may
  forget to sync every doc — perfect sync across every .md file is a
  known maintenance burden with diminishing returns.

  Source code (`src/**/*.ts`, `src/**/*.svelte`) is the single source
  of truth. Always cross-check against the actual source files before
  relying on any specific number (test count, record bound, key
  length), file path, function name, or config key.

  If you find a discrepancy, please open a PR — the doc is wrong, not
  the source.
-->
