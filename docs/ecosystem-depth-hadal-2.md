<!--
  SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
  SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial
-->

# The Hadal Depth Benchmark, Part 2 — zylaxium versus the vault class

Date: 2026-12-15. The first hadal benchmark ended on its own honest
limit: "for question 2 the fair peer set is not BMI calculators at
all" ([ecosystem-depth-hadal.md](ecosystem-depth-hadal.md) §2). This is
that peer set, measured. Question 2, restated: "keep personal data
private, offline, serverless, telemetry-free, and revivable after 1–5
dormant years." The class that has spent two decades on exactly that
question is the local-first vault / password-manager class — so that is
the class this document measures, with the same discipline as the first
landing: every number below was measured on one machine in one session,
each peer's parameters were read back from its own artifacts (never
assumed), one hypothesis was measured and refuted (§4), and the honest
NOs are stated where nothing honest could be measured.

## 1. The benchmark design

- **Measured peer 1 — KeePassXC 2.7.4, via `keepassxc-cli`** (the CLI
  automation shape; sourced from the Debian bookworm pool because the
  upstream GitHub release host was unreachable from the bench sandbox —
  the same upstream binary, version printed by the bench). Corpus:
  KeePass2-XML imports of 100 / 2,000 / 10,000 entries. 2,000 is this
  repository's own LTS horizon (years of daily records); 10,000 is one
  order beyond it. Every database is created at the CLI's own defaults
  (1,000 ms calibrated KDF target), and the achieved KDF is read back
  from `db-info` per database: AES-KDF at 68–73 million rounds.
  Operations: unlock+list (the read path), single-entry add (the write
  path), and a byte-flip tamper probe (one byte at 60 % depth must make
  the database refuse to open). Five runs per size, medians reported.
- **Measured peer 2 — the pass physics via gpg 2.4.7** (the standard
  unix password store shape: one OpenPGP-encrypted file per secret). An
  Ed25519/Cv25519 key with a passphrase (the unlock cost is the point),
  then: insert N secrets (the public-key write path — no passphrase on
  writes), decrypt-one cold (agent killed first) and warm, and the
  whole-vault read.
- **The honest NO — Bitwarden.** The named Bitwarden-class peer is
  REJECTED for measurement, reason: a server account is a precondition
  — the local vault does not exist before registration and login against
  the Bitwarden server, and a benchmark that cannot honestly register
  an account measures nothing. Class fact only, cited from the vendor:
  KDF defaults are PBKDF2-SHA-256 at 600,000 iterations, or Argon2id
  (bitwarden.com/help/kdf-algorithms).
- **The own side — this tree's own instruments, run in the same
  session:** `scripts/dev/chain-bench.ts` (the witness chain engine)
  and `scripts/dev/kdf-bench.ts` (the Argon2id engine). One provenance
  per number: the peers ride `scripts/dev/fair-peer-bench.ts`
  (committed with this document; it re-runs every measurement below).
- **The machine:** a shared 2-vCPU Intel Xeon cloud sandbox, 4 GB RAM.
  Every `keepassxc-cli`/`gpg` number is process-per-command — fork,
  exec, KDF, work. The GUI reality amortizes the unlock derivation over
  a session (as zylaxium does); the per-save costs measured here are
  format physics, not process artifacts (§3).

## 2. The measured tables

KeePassXC 2.7.4, `keepassxc-cli`, 5-run medians (canonical run,
2026-12-15):

| N      | file   | KDF (read back)    | unlock+read | unlock+read+write | write delta | tamper  |
| ------ | ------ | ------------------ | ----------- | ----------------- | ----------- | ------- |
| 100    | 5.4 KB | AES 68,181,816 rds | 981 ms      | 1,949 ms          | 968 ms      | refused |
| 2,000  | 83 KB  | AES 73,170,728 rds | 1,145 ms    | 2,267 ms          | 1,122 ms    | refused |
| 10,000 | 416 KB | AES 73,170,728 rds | 1,612 ms    | 3,058 ms          | 1,446 ms    | refused |

The pass physics, gpg 2.4.7 (5-run medians; key generation 2,164 ms,
once):

| N      | insert (median) | decrypt-one cold | decrypt-one warm | whole-vault read                                                                |
| ------ | --------------- | ---------------- | ---------------- | ------------------------------------------------------------------------------- |
| 100    | 4 ms            | 291 ms           | 285 ms           | 29,118 ms (measured)                                                            |
| 2,000  | 5 ms            | 293 ms           | 287 ms           | 578,684 ms (measured)                                                           |
| 10,000 | 5 ms            | 291 ms           | 287 ms           | 2,867,698 ms (extrapolated: per-op median × N, above the ten-minute spawn wall) |

zylaxium, same machine, same day, this tree's instruments:

| instrument                                                            | number                                             |
| --------------------------------------------------------------------- | -------------------------------------------------- |
| `kdf-bench.ts` — Argon2id 64 MiB / t=3 (the wasm engine the app runs) | 218.6 ms mean derivation (JS fallback: 2,568.5 ms) |
| `kdf-bench.ts` — AES-256-GCM engine seal/open, 2,957-byte payload     | 79.4 / 81.6 µs per value                           |
| `chain-bench.ts` — witness chain at 2,000 records, warm append        | 8.1 ms plain / 6.1 ms keyed per save               |
| `chain-bench.ts` — the 50-append lane (n=2050)                        | 9.1 ms plain / 8.5 ms keyed per save               |

## 3. The cross-check: what the numbers actually say

- **Unlock.** KeePassXC's calibrated default spends ~1 s deriving
  (AES-KDF, ~73M rounds on this box). zylaxium's Argon2id at 64 MiB /
  t=3 spends 218.6 ms — on the same machine, a memory-hard KDF at
  OWASP-floor-plus parameters is ~4.5× cheaper in wall time than the
  peer's iteration-hard default. Both sides pay it once per session;
  gpg's S2K is nearly free (~5 ms of the 285 ms cold decrypt — see §4).
- **The write path.** The KeePassXC single-entry write costs 2× the
  derivation: the add-minus-ls delta is 968–1,446 ms at every corpus
  size, i.e. ≈ one full KDF per save. This is KDBX4 format physics —
  every save regenerates the transform seed and re-runs the key
  derivation, a deliberate re-key-on-save property of the format — and
  it holds in the GUI exactly as in the CLI. zylaxium's save path
  re-derives nothing: the session key derived at unlock seals each
  value with a fresh IV in ~80 µs, and the witness chain's warm append
  costs ~8–9 ms at the 2,000-record horizon. The measured contrast at
  the shared horizon: a single-entry write ≈ 2.27 s (KeePassXC) versus
  ~9 ms (zylaxium's chain + envelope path) — a two-orders difference
  that belongs to where the KDF is paid, not to language or engine
  speed.
- **The read path.** KeePassXC's whole-file decrypt grows linearly and
  cheaply (ls minus its ~1 s KDF ≈ 160 ms at 2,000, ~600 ms at 10,000
  — mature streaming C++). The pass shape pays a per-secret process
  spawn (~287 ms each): a whole-vault read is 9.6 minutes at 2,000
  secrets, measured — fork+exec endurance, not crypto. zylaxium's reads
  ride the in-memory cache with the chain's warm recompute at ~8–25 ms.
- **Tamper.** Both measured sides refuse: the byte-flip probe fails
  KeePassXC's HMAC at every corpus size (this bench), and the runtime
  harness proves the witness freeze live on this tree (P11).

## 4. The hypothesis measured and refuted

Before measuring, the working shape of this table was byte-dominated:
"the CLI write cost scales with file size." The measurement refutes it.
From 2,000 to 10,000 entries the file grows 5× (83 KB → 416 KB) while
the write delta grows 1.29× (1,122 → 1,446 ms) — the derivation
constant (~1.08 s) dominates, and the byte term is ≈ 40 µs per entry.
The second working shape — "gpg's cold decrypt pays a meaningful S2K
premium over warm" — is also refuted: the measured premium is ~5 ms
(291 vs 285–287 ms), invisible under the process-spawn floor. Both
refutations are cheap to re-run: `scripts/dev/fair-peer-bench.ts`.

## 5. The verdict, stated honestly

On the crypto contract, zylaxium measures AT the vault class: the same
KDF family (Argon2id, at parameters the OWASP floor pins), AEAD at
rest, tamper refusal proven on both sides — and the browser-native
seat pays its derivation once per session while saving in single-digit
milliseconds. On the hull, the verdict of the first benchmark extends
rather than inverts: KeePassXC remains the deeper hull — a two-decade
C++/Qt format lineage, hardware-key support, and an external security
review on the record
(keepassxc.org/assets/pdf/KeePassXC-Review-V1-Molotnikov.pdf) — and
nothing in this table challenges that. What the table gives the
commercial seat is different: the measured claim that a zero-install,
zero-binary, browser-only vault can hold the vault class's own crypto
contract at its LTS horizon, with the sequence-witnessed ledger as the
property none of the measured peers carry (a KDBX file detects
tampering with itself; it does not witness the history's order, and
OpenPGP per-file integrity says nothing about the set). That is the
pricing posture, and now it is a measured one.

## 6. The platform watchlist, verified this date

The five standing triggers (recorded with their URLs in
[DORMANT.md](../DORMANT.md) — "Platform Watchlist"), verified 2026-12-15:

1. **Storage Buckets** — Chromium-only (Chrome/Edge 122+, ~75 % global;
   Firefox/Safari none — caniuse.com/wf-storage-buckets). No action
   while the product stays cross-browser.
2. **OPFS sync handles** — standardized in the WHATWG File System
   Living Standard (fs.spec.whatwg.org); the vault's `flush()` lane
   already rides them. No action.
3. **WebCrypto zeroization** — still no key-destruct API (absent from
   Web Crypto Level 2, w3.org/TR/webcrypto-2, and from the WICG
   modern-algorithms proposal, updated Oct 2026). The Z8 WebCrypto
   fallback physics stays documented. Keep watching.
4. **Vite / Deno / SvelteKit majors** — the tree already rides the
   current majors (Vite 8.3.7, SvelteKit 3.4.1, Svelte 5.59.2, Deno
   2.9.8); the fired majors (Vite 8.0 stable 2026-03-12, Rolldown;
   SvelteKit 3) were absorbed by the dependency lanes. No pending
   trigger.
5. **SLSA / attestation** — SLSA v1.1 is current (slsa.dev/spec/v1.1),
   no format break for the D3 Ed25519 lane. No action.

Provenance note: every peer number above was produced by
`scripts/dev/fair-peer-bench.ts` (exit 0, 2026-12-15) on the stated
machine; the zylaxium numbers by `scripts/dev/chain-bench.ts` and
`scripts/dev/kdf-bench.ts` in the same session. The CLI's
`db-create`/`import` path measured here calibrated AES-KDF (~73M
rounds at the 1,000 ms target) — the bench reports what the artifact
itself says. A GUI-created database on the Argon2 family defaults
would change the derivation wall (Argon2id at GUI-tier memory is
cheaper per derivation than the measured 1 s AES-KDF calibration on
this box — zylaxium's own 64 MiB/t3 Argon2id runs 218.6 ms), but the
property the write-path contrast turns on — a full key-derivation on
every save — is KDBX format physics and holds for either KDF. The
peer's external audit record (Molotnikov, keepassxc.org) is cited in
§5.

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
