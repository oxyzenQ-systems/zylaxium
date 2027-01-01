<!--
  SPDX-FileCopyrightText: 2025-2027 rezky_nightky (oxyzenQ)
  SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial
-->

# zylaxium — Depth Hardening Gems + Cybercryo Audit (December 2026, second pass)

**Audit date:** 2026-12-24
**Audited tree:** `main` at `4f1d7bd` (baseline), fix commit `d25a222`
**Tasks covered:** night-depth-hardening-gems-1 (precision verification —
real or gimmick), night-cybercryo-1 (infra + sharpest-skill depth audit),
and the five-category LTS cross-check (stability, hygiene, optimization,
security, LTS stability / scale).
**Method:** full local gate re-run (gate-keepers wholesale, build.sh
check-all essentials, the complete vitest battery, the for-all proof
tier, a fresh production build), then line-level reads of every
sharpest-skill module (crypto-primitives, kdf-wasm-engine, ledger-chain,
ledger-continuity, history-io, service worker, hooks.server) with
external cross-verification of the published known-answer vectors, a
mechanical dead-export sweep across `src/`, `scripts/`, and `proofs/`,
and a strict re-audit of the CI time-budget law and the actions-pin
law with a corrected YAML job parser. Every verdict below names what
was actually executed; nothing is reported as verified that was not
run on this machine or on this commit's CI lanes.

---

## 0. Verdict

**The precision claims are real, not gimmick — proven against external
anchors, not just against their own tests.** The one actionable finding
of this pass is a governance-hygiene gem: eight LOC ratchet watermarks
had drifted above the real file sizes (files shrank after their last
recording), so eight files carried undisclosed growth headroom —
`animation.css` alone had 124 lines of silent slack. The fix tightens
every watermark to the exact measured count (commit `d25a222`, pure
debt shrink, zero behavior change) and all five CI lanes verified green
on the fix commit. Every other audited area re-verified at peak and was
deliberately untouched, with the skip reasons recorded below so the
next pass re-checks assumptions instead of re-deriving them.

---

## 1. Precision verification — real or gimmick (night-depth-hardening-gems-1)

The gimmick risk with self-contained test suites is circularity: a
test that pins a constant the author also wrote proves nothing. Every
precision claim was therefore re-anchored against a source outside the
repository:

- **RFC 9106 section 5.3 Argon2id KAT (the wasm engine's known-answer
  vector):** the recorded tag
  `0d640df58d78766c08c037a34a8b53c9d01ef0452d75b65eb52520e96b01e659`
  was cross-checked against the published RFC text at
  rfc-editor.org — byte-for-byte the official vector (password 0x01*32,
  salt 0x02*16, secret 0x03*8, AD 0x04*12, m=32, t=3, p=4). The engine
  and the noble fallback both reproduce it live through the real ABI
  (`kdf-wasm-engine.test.ts`, re-run green on this machine). REAL.
- **RFC 8032 section 7.1 Ed25519 vectors (the D3 publisher verifier):**
  the two pinned vectors are the standard's TEST 1 (empty message, key
  `d75a9801...`) and TEST 2 (message `0x72`, key `3d4017c3...`) — the
  published values, not author-invented ones. REAL.
- **The for-all proof tier** (eight machine-checked theorems over their
  stated finite domains): re-run live, 50/50 green in seconds. The
  harnesses import the same source modules through relative paths (no
  copies, no re-implementations), so a law the proofs verify is a law
  the app bundles. REAL, with the honest limits stated in the tier's
  own census (finite domains, literal quantification).
- **The chain checkpoint engine (ledger-chain.ts):** the soundness law
  (every cached prefix is re-verified digest-by-digest on every
  compute; divergence forces a rechain; stale checkpoints drop) was
  read at the source level and holds — the cache deduplicates work,
  it never skips it. The two-realm battery and the tamper property
  battery re-ran green, and the A/B bench below reproduces the
  measured claims with the cost model stated honestly in the bench's
  own output ("the per-record verification pass still runs by design —
  soundness over showmanship"). REAL.
- **The artifact provenance gate:** a fresh production build was
  produced on this machine and the gate ran over the emitted bundle —
  zero plaintext identity, D3 present, masked words present, PWA
  manifest field parity. The gate gates a real build, not a fixture.
  REAL.
- **The device-tier Argon2id ladder:** OWASP floor clamps and the
  read-side caps (256 MiB / t8 / p4) verified in source and by the
  caps battery; the envelope-driven cross-device contract (decrypt
  honors the writer's recorded rung) verified in the ladder battery.
  REAL.

**Precision verdict:** no gimmick found on any audited claim. The
documentation's habit of stating the honest limit in the same breath
as the claim (wasm linear memory readable from the host, single-pinned
browser for runtime proofs, watermark semantics) was itself verified
against the source and held everywhere it was checked.

## 2. Infra and sharpest-skill depth audit (night-cybercryo-1)

- **CSP (hooks.server.ts):** per-directive allowlists, no wildcard
  origins, `'wasm-unsafe-eval'` narrowly justified (the KDF worker's
  Rust engine; without it the engine's fail-closed gate refuses the
  artifact and derivations fall back to pure JS — availability never
  trumps correctness), Vercel toolbar grants preview-only, HSTS/COOP/
  CORP/COEP set. Peak, untouched.
- **Service worker:** message handler origin-checked against
  `sw.location.origin`; fetch handler is GET-only, same-origin-only,
  range-passthrough; every network wait bounded (3 s cold-start, 8 s
  refresh — the Android 12 offline cold-start fix); the integrity
  manifest gates adoption, activate, and (round-robin) navigation; old
  caches die only behind a cleared gate. Peak, untouched.
- **Import boundary (history-io.ts):** bounds stack three deep —
  5 MB file cap, then the 10,000-record burn bound before any
  integrity work, then per-record finite/bounds validation mirroring
  `INPUT_LIMITS` with the 24-hour clock-skew allowance (the `1e999`
  Infinity-literal class is rejected explicitly). `toRecord` is always
  paired with an `isValidRecord` filter at every call site (verified by
  sweep — four call sites, all filtered). Peak, untouched.
- **The sharpest skill stack (crypto-primitives, kdf-wasm-engine,
  ledger-chain, ledger-continuity, at-rest, storage, backup, db,
  locks, witness-key, seal-key):** line-level reads found the module
  headers' claimed invariants exactly implemented — single-ownership
  zeroization (`importAesKey` wipes on return), fail-closed artifact
  gate (digest + ABI surface + ABI version before instantiation),
  keystore/seal seat-kind separation (an HMAC slot refuses every seal
  call and vice versa), the freeze rule and the vault veto, the
  purge-guard law, and the tx-oncomplete durability contract. This
  re-audit found no new gap beyond the ratchet watermarks; the
  prior pass's gem (the `onversionchange` yield law, `22d181e`) is
  confirmed present in-tree at `db.ts:91`.

## 3. The five-category cross-check

### 3.1 Stability and crash

Baseline on this machine: gate-keepers 20/20 (after provisioning the
pinned Deno 2.9.8, b3sum, actionlint, yamllint, codespell, shellcheck
— the initial 2 failures were environmental, not code), the full
vitest battery **71 files / 936 tests, all green**, the proof tier
50/50, type-check and lint green inside `build.sh check-all -q` until
the mandated two-minute kill (the chain had passed format + 11 audit
gates + type-check + lint + the deno-audit lane by then; the full
battery was completed standalone). Adversarial stress surfaces
re-verified: hostile KDF envelopes capped fail-closed, the SW bounded
against dead radios, the import gauntlet (runtime-proof P15) driving
poisoned envelopes through the real UI, runtime cache trimmed at 60,
poisoned precache entries surviving at most a bounded number of
navigations. No crash, coredump, or failure surface found; no
regression introduced (the pushed commit touches a JSON ledger only,
and all five CI lanes green on it).

### 3.2 Code hygiene (dragon hunt)

Mechanical sweep of every export across `src/`, `scripts/`, `proofs/`
against the full runtime + test + script corpus: 50 candidates flagged,
every one resolved on inspection — 40 are types/interfaces consumed as
types or re-exported, the remaining 10 value exports are self-used
(`prefetchOnIdle`, `AUTO_UPDATE_CHECK_INTERVAL_MS`,
`isVaultWorkerAvailable`, `UNLOCK_DOOR_SUBMIT`, `READ_META`), declared
public-contract surface (`LICENSE_LINE`, `SOURCE_LINE` — the
"ONE place to update" law in signature.ts's own header),
gate-library surface (`CORE_EXTENSIONS`, `normalizeSpdxLicense`), or
ambient type declarations (`adjacencyGraphs` in a .d.ts). **No zombie,
stale, duplicate, or redundant code found** — the prior audit's
dormant-surfaces ledger (restore/unlock entry points pinned for future
UIs) still holds and those exports stay deliberately. `hex.ts`
remains the single hex home; the two hand-rolled hex loops found
(share-image CSS color, kdf-wasm-engine digestHex) are leaf-local and
acceptable under the dependency-leaf design law.

### 3.3 Optimization

The hot paths already carry profiled optimizations with honest cost
models, re-measured live on this machine (chain-bench, 2000 records,
4 interleaved rounds, byte-identity gated before timing): plain chain
legacy 45.0 ms vs sync-cold 29.5 ms (1.5x) vs warm-append 10.8 ms
(4.2x); appends 9.2 ms per save vs 91.1 ms legacy single recompute
(10x per save); keyed warm 2.2x with the keyed cold path paying the
verification floor by design. The calculator path is a single guarded
division with nothing to profile; the KDF bench's 11.3x wasm claim is
re-measurable any time and was not re-burned this pass (the
byte-identity suites already pin the engine contract). **Skip at
peak — over-engineering beyond the measured need would trade soundness
headroom for show.**

### 3.4 Security hardening (white-hat pass)

- No `eval`, `new Function`, `innerHTML` assignment,
  `insertAdjacentHTML`, or `document.write` anywhere in `src/`.
- Every `{@html}` site feeds `t('about.*')` keys whose values are
  static locale-dict strings carrying only `<em>` emphasis — swept
  all four locales for `on*=`, `javascript:`, `<script`, `<iframe`,
  `srcdoc`: clean. All `target="_blank"` links carry
  `rel="noopener noreferrer"`.
- No prototype-pollution merge surface: parsed import JSON is never
  Object.assigned or spread into live objects; records pass the
  validate-then-cast pair.
- `verifyPassphrase` decides through the AES-GCM auth tag (a
  constant-time hardware primitive), not a string compare — no timing
  oracle. Both integrity compares verified constant-time (XOR loop,
  `crypto.subtle.verify`).
- Supply-chain posture re-verified live: `audit:supply-chain` green
  (deny.toml structural verdicts all at deny), `audit:vite-cve` green,
  `audit:deps` green inside check-all, every `uses:` pin in the
  workflow estate is a 40-hex SHA (the two parser flags were a local
  composite action — legal — and a prose mention inside a comment).
  CodeQL lane green on the fix commit.
- **CI time-budget law re-audited with a corrected job parser:**
  every actual job in all 14 workflows declares `timeout-minutes`;
  the compute seats sit at or under 10, the three named waiter seats
  (15/20/20/45) carry their watched-window comments. An earlier
  parser draft misread YAML trigger blocks (`push:`, `schedule:`) as
  jobs — corrected, the law holds.

### 3.5 LTS stability and scale

- The ledger's LTS horizon (10,000-record import cap ≈ 27 years of
  daily entries; 2,000-record bench) is covered by the O(1)-amortized
  chain cache and the bounded save floor, re-measured above.
- The ratchet ledger is the one place this pass found long-term
  rot: watermark semantics are a ceiling (the gate is honest —
  only a file shrinking below 600 mandates an entry removal), but
  eight ceilings sat above the real files, silently widening the
  debt the ratchet exists to shrink. **Fixed**: every recorded
  watermark now equals the exact measured count (BmiForm 671→670,
  BmiHistorySparkline 768→751, DebugPanel 926→903, storage 618→612,
  share-image 961→960, +page.svelte 945→907, animation.css 770→646,
  data-cards.css 756→751; `generated` moved to 2026-12-24).
  `audit:loc` and `format:check` green after the edit; CI green on
  the commit.
- The docs-sync check found no doc pinning the old counts (the audit
  trail quotes historical ratchet moves as history, which stays
  accurate); no stale reference was left behind by this change.

## 4. Skip register (peak, untouched, and why)

| Area                                       | Verdict          | Why untouched                                                                                                                                    |
| ------------------------------------------ | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| crypto.ts / crypto-primitives.ts           | peak             | zeroization + engine order laws verified at source level; RFC KAT external-anchored                                                              |
| kdf-wasm-engine.ts                         | peak             | fail-closed artifact gate (digest + ABI v2), seat-kind separation, provenance lane                                                               |
| ledger-chain.ts                            | peak             | cache soundness law holds; bench reproduces with the honest cost note                                                                            |
| ledger-continuity / rotation / lock        | peak             | freeze rule, vault veto, single-writer law, rotation verdict all battery-pinned and re-run green                                                 |
| service worker                             | peak             | origin checks, bounded waits, integrity gate, round-robin re-digest                                                                              |
| hooks.server.ts CSP                        | peak             | allowlist discipline, no wildcards, preview-only grants                                                                                          |
| CI time budget                             | peak             | every real job declares timeouts; waiter seats named                                                                                             |
| actions pins                               | peak             | all 40-hex; freshness lane warn-by-design (no standing secret)                                                                                   |
| Metrics core determinism                   | peak             | exact-constant law pinned by math-precision suite + for-all classifier theorem                                                                   |
| Deterministic tiebreak for same-ms records | rejected (again) | re-ordering an existing hash chain false-positives the witness on upgrade — migration cost exceeds the edge (hardening-5 verdict, still correct) |

## 5. Environment notes (reproducibility)

This sandbox lacked the pinned tools at session start; provisioning
was required to run the gates honestly rather than skip them: Deno
2.9.8 (the `.tool-versions` pin) from the official release, actionlint
1.7.7, yamllint + codespell + shellcheck-py via pip, and a b3sum CLI
shim backed by the `blake3` PyPI module implementing the same
BLAKE3 digest (the IP-evidence and signature-asset gates verified
green through it; CI runs the real b3sum). `check-all -q` was killed
at the mandated two minutes (during the vitest phase, after 17
consecutive greens) and the full battery was completed standalone —
the same steps CI runs, split across invocations.

## 6. Re-verification commands

Expected outputs are the 2026-12-24 readings; the wholesale lane and
the vitest battery grow with the tree.

```sh
bash scripts/gate-keepers.sh                  # 20 sections, all pass
deno task test:ci                            # 71 files / 936 tests
deno task test:proofs                        # 8 harnesses, 50 verdicts
deno task build && deno task audit:artifact  # fresh-build provenance
deno run --unstable-sloppy-imports --allow-read=. --allow-env \
  --no-prompt scripts/dev/chain-bench.ts     # the A/B bench
python3 scripts/gates/check-ip-evidence.py   # needs b3sum on PATH
```

## 7. Closing statement

The two mandates of this pass were honesty checks: prove the
precision claims are not gimmick, and prove the infra depth is real.
Both held — the known-answer vectors are the published standards'
own bytes, the proof tier decides its stated domains on the bytes the
app runs, the benches reproduce with their cost models stated in the
same output, and the one rot found (eight ratchet watermarks grown
soft) was governance hygiene, not a failure mode — fixed in one
reviewable commit, every lane green on it. Everything else verified
at peak and was left alone, with the skip register above recording
why, because a skip without a reason is how staleness starts.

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
