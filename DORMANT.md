<!--
  SPDX-FileCopyrightText: 2025-2027 rezky_nightky (oxyzenQ)
  SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial
-->

# zylaxium Dormant Maintenance Guide

This guide is the wake-up checklist for zylaxium after a quiet period of 1-5 years.

## Current Capsule

- App: zylaxium
- Version: `80.10.1`
- Toolchain: Deno `2.9.8` from `.tool-versions`
- Node range: `24.x`
- Framework: SvelteKit 3, Svelte 5, TypeScript
- Engine toolchain: Rust `1.101.0` pinned in `engine/argon2id/rust-toolchain.toml` (only needed to rebuild the wasm KDF artifact via `scripts/ci/wasm-provenance.sh --refresh`; the embedded artifact is verified against the crate in CI without a local Rust install)
- Deployment target: Vercel with `@sveltejs/adapter-vercel`
- License: AGPL-3.0-only OR LicenseRef-Commercial, spelled identically in every source header and the manifest (night-cyber-blade-3 unified the two-form law)

## Wake-Up Order

1. Install the pinned toolchain if possible.
2. Run the one-command bring-up: `./scripts/setup.sh` (toolchain check against the `.tool-versions` pin, `deno install --frozen`, and the pre-commit gate wiring in three idempotent phases). Or run the steps by hand:

```bash
deno install --frozen
```

3. Run the validation gate. The canonical entry point is the local gatekeeper:

```bash
./scripts/build.sh check-all
```

This runs the full chain — the exact enumeration lives in
`scripts/build.sh` under `check_all` (format:check, the audit battery,
`test:deno-audit`, type-check, lint, `test:ci`, build, `audit:artifact`
closing the chain). The lighter `deno task verify` runs a four-audit
slice (loc, headers, branding, pwa-offline) with `test:deno-audit` +
`test:run` in place of `test:ci`.

4. If the frozen install fails because the ecosystem moved, update Deno or Node deliberately, then make dependency changes in a dedicated maintenance commit.
5. If `audit:deps` fails because new advisories were published against pinned transitive deps during the dormant period, bump the relevant `overrides` in `package.json` (do not weaken crypto deps). If no fixed release exists within the pinned major, add a temporary entry with a reason and an expiry to `scripts/audit-allowlist.json` instead of weakening the gate. Re-run `deno update --compatible --lockfile-only`, then `deno install --frozen` and `./scripts/build.sh check-all`.
6. If CI fails only because GitHub Actions runners/actions changed, update workflow actions without touching app behavior.

## Platform Watchlist

The standing triggers for out-of-band deepening — each names the platform
move that would fire it, so a wake-up checks the world before it checks
the tree. Last verified 2026-12-15 (the full record, with the fair-peer
measurements taken the same day, lives in
[docs/ecosystem-depth-hadal-2.md](docs/ecosystem-depth-hadal-2.md)):

- **Storage Buckets API (per-bucket eviction)** — fires if a second
  engine ships it. Verified: Chromium-only (Chrome/Edge 122+, ~75%
  global usage; Firefox and Safari unsupported —
  caniuse.com/wf-storage-buckets, Nov 2026 data). No action while the
  product stays cross-browser: the IndexedDB + `persist()` path
  remains the law.
- **OPFS sync-handle standardization** — fires if the WHATWG File
  System spec moves sync access handles or the engine matrix shifts.
  Verified: `FileSystemSyncAccessHandle` is spec'd in the WHATWG File
  System Living Standard (fs.spec.whatwg.org) and the vault's
  `flush()` lane already rides it. No action.
- **WebCrypto key zeroization API** — fires if an engine ships an
  active destroy/zeroize for CryptoKey (the Z8 WebCrypto fallback
  physics could then retire its documented GC limitation). Verified:
  absent from Web Crypto Level 2 (w3.org/TR/webcrypto-2) and from the
  WICG modern-algorithms proposal (wicg.github.io/webcrypto-modern-algos,
  updated Oct 2026 — algorithms, not key lifecycle). Keep watching.
- **Vite / Deno / SvelteKit majors** — fires on a major the tree has
  not absorbed. Verified: the tree already rides the current majors
  (Vite 8.3.7 — Vite 8.0 stable shipped 2026-03-12, Rolldown-based;
  SvelteKit 3.4.1 with Svelte 5.59.2; Deno 2.9.8), so the weekly
  dependency lane owns the residual patch deltas, not a deepening
  task. No action.
- **SLSA / attestation evolution** — fires if the provenance
  framework's changes affect the D3 Ed25519 lane's format or
  verification posture. Verified: SLSA v1.1 is the current spec
  (slsa.dev/spec/v1.1) with no format break for a self-built,
  in-repo attestation lane. No action.

## CI During Dormancy

- Scheduled guardians run weekly on Sunday, WIB-morning anchored: dependency maintenance (Sunday 10:00 WIB — the `deno.lock` + oQs-BW1 address lane and the Rust engine lockfile lane each ship their own dated pull request), CodeQL (Sunday 10:00 WIB), the security audit (Sunday 10:30 WIB, 30 minutes after maintenance so it audits refreshed lockfiles), and the runtime proof harness (Sunday 11:00 WIB, the fail-closed runtime claims in a pinned browser — the claim enumeration lives in `scripts/proof/run-proof.ts`). The Lane Janitor sweep runs daily (10:30 WIB) closing un-blessed weekly pull requests past their 24-hour TTL and sweeping every lane branch no open pull request claims.
- GitHub disables scheduled workflows after 60 days without repository activity and sends one notice. This is expected while dormant; re-enable each workflow from the Actions tab (or `gh workflow enable <name>`) as part of wake-up.
- The self-heal and runtime-probe lanes are retired, and the 2026-12-11 zero-secret conversion retired the `MAINTENANCE_PAT` with them, so the estate carries no standing credential at all: pin freshness re-reads on every commit through the pre-commit advisory gate, the sweep heals on demand, and every automation lane rides the per-run `GITHUB_TOKEN`.
- The dependency maintenance lane ships itself zero-secret (night-independent-7, the zylaxion law; night-master-infra-1, the zejtron port): each lane's commit job pushes a dated `chore/deps-YYYY-MM-DD` (or `chore/rust-deps-YYYY-MM-DD`) branch, opens the pull request with the per-run `GITHUB_TOKEN`, dispatches the estate gate onto the branch so the required check `build.sh check-all -q` reports on the PR head, and arms server-side auto-merge (REBASE) — GitHub merges the green lane itself the moment its own ruleset evaluation passes. The post-ship watchdog (`scripts/ci/lane-watchdog.sh`) is the fallback and the red seat: a red required check closes the pull request and deletes its branch, a merged lane's branch is deleted by the watchdog's own hand (GitHub's auto-delete setting never fires for a job-token merge), and a lane neither armed nor ended inside the window fails visibly instead of parking. A pull request the owner never blesses is closed by the Lane Janitor after its 24-hour TTL (night-independent-8) — the daily 03:30 UTC anchor when the schedule fires, and the same two engines riding every maintenance run as an always-on queue reset (the weekly supersede law, added after the first daily anchor of 2026-12-12 never fired in either estate), so no parked PR can pile up across a dormant period even on a scheduler-silent day. The lane validates the refreshed lockfiles before committing; no-op weeks stay green without opening a pull request.
- Every automation commit must stay format-clean (`prettier --check .` gates CI): the on-demand pin sweep writes single-space pin comments, and any future automation writer must run prettier on `.github/workflows/` before committing. Keep new automation writers inside that contract.
- A failed scheduled run sends notifications on purpose (the guardian contract). Fix the cause; do not disable a lane silently.

## Data Safety Rules

Do not delete, rename, or migrate these without a compatibility plan:

- `STORAGE_KEYS.HISTORY` / `bmi.history` (localStorage)
- `STORAGE_KEYS.BMI_GOAL` / `bmi.goal` (localStorage)
- `STORAGE_KEYS.BMI_GOAL_START` / `bmi.goal.start` (localStorage)
- `STORAGE_KEYS.UNIT_SYSTEM` / `bmi.unitSystem` (localStorage)
- `STORAGE_KEYS.LOCALE` / `bmi.locale` (localStorage)
- `STORAGE_KEYS.WALLPAPER_THEME` / `bmi.wallpaperTheme` (localStorage)
- `STORAGE_KEYS.PASSPHRASE_HINT` / `bmi.passphrase_hint` (localStorage)
- OPFS file `vault-backup.json` (night-frontier-Z4: the flush-written vault tier, the latest backup snapshot as the second durable home; restore falls back to it when the IndexedDB rotation is gone — never edit it by hand, never add files to the OPFS root, the P3 inventory law asserts it stays exactly this one; since night-frontier-Z7 the snapshot's witness entry is a CONSUMED anchor — the tri-home law consults it before any unanchored re-anchor)
- IndexedDB `meta` store entry `__history_chain_head` (the continuity witness, night-frontier-Z3: JSON `{ head, length }` for a plain witness; night-frontier-Z6 adds `{ mode: 'keyed', kf }` for a passphrase-protected ledger — `kf` is the public SHA-256 fingerprint of the attestation key, never secret material; a restore tombstones it to an empty string for pre-Z3 snapshots - never delete it without clearing `bmi.history`, never rewrite it outside a legit write)
- IndexedDB `meta` store entry `__encryption_verifier` (AES-GCM ciphertext of known verifier plaintext; never the passphrase itself)
- IndexedDB `meta` store entry `__at_rest_salt` (device-local at-rest salt; not secret, defeats precomputation only)
- At-rest seal format `bmi-at-rest-v1` (sealed health values behind the same storage keys; readable only with the ledger passphrase)
- Storage origin marked persistent via `navigator.storage.persist()` (eviction resistance; a denial is reported, not hidden)
- IndexedDB write transactions carry `durability: 'strict'` (fsync-at-commit hint; a hint per spec, honored on Baseline-2024 engines)
- IndexedDB `backups` store (encrypted backup blobs)
- Encrypted backup format `bmi-encrypted-v3` (legacy `bmi-encrypted-v1` readable)
- Argon2id and PBKDF2 legacy import support

BMI inputs, history, goals, encryption verifier data, and backups are device-local. Do not introduce an app backend for health data.

## PWA Offline Smoke Test

Use a production build or deployed preview.

1. Open the app online.
2. Navigate through Welcome, Calculator, Gauge, Reference, About, and Info.
3. Install the PWA.
4. Close all app/browser tabs.
5. Disable network.
6. Open the installed PWA.
7. Expected result: the real zylaxium app shell opens. The black `zylaxium is offline` fallback should not appear if the app shell was previously cached.
8. Re-enable network and refresh once to confirm updates still work.

Always run `deno task audit:pwa-offline` after changing [src/service-worker/index.ts](src/service-worker/index.ts).

## Release/Deploy Notes

- Local production build: `deno task build`
- Preview production build: `deno task preview`
- Vercel runtime: `nodejs24.x` in workflows and adapter configuration
- Release tags: `v<major>.<minor>.<patch>` (pre-release: `-<suffix>`)
- Version sync: `deno task zylaxium-update-version <version>`

Do not edit version strings manually across files.

## Dependency Policy

- Prefer minimal compatible updates.
- Keep `deno.lock` committed.
- Use `deno install --frozen` in CI.
- Run `deno task audit:deps` (policy-gated scan) after dependency changes. It fails on critical/high/moderate advisories unless an unexpired entry in `scripts/audit-allowlist.json` accepts them; low advisories warn without blocking.
- Keep dependency update automation PR-first unless an emergency hotfix requires direct push.
- Avoid adding runtime dependencies for small scripts or maintenance checks.
- Use `deno update --compatible --lockfile-only` only for an intentional lock refresh. It resolves newer releases within declared ranges; review the lock diff and run the full quality gate before committing.
- The engine dependency tree rides a structural supply-chain policy (night-supply-1): `argon2` is exact-pinned (`=0.6.0`) and, since night-frontier-Z6, the keystore seat's `hmac` (`=0.12.1`) and `sha2` (`=0.10.9`) ride the same exact-pin rule; `engine/argon2id/deny.toml` denies git sources, unknown registries, duplicate versions, and yanked crates, and `cargo deny check bans sources` blocks every push and every swept lane. The cargo-deny scanner installs through a committed digest (`scripts/ci/install-cargo-deny.sh`) — never fetch-executed. Cargo never executes in a job that holds write permission: build gates run read-only, commit jobs only copy and stage files.
- Run `deno task audit:supply-chain` after any manifest, lockfile, or CI change: it checks registry-only ranges, disabled npm lifecycle scripts, no unpinned fetches or pipe-executed downloads, every lockfile integrity hash, and the engine exact-pin plus deny.toml verdicts.

## Core Code Rules

- Core `*.ts`, `*.js`, `*.svelte`, and `*.css` files must stay under 1000 LOC.
- Split large files by domain, component, or service ownership.
- Keep source/config copyright and SPDX headers intact.
- Do not add headers to Markdown, text files, generated output, build artifacts, dependencies, or coverage.

## Security Boundaries

- Never log passphrases, derived keys, verifier plaintext, decrypted backups, encrypted backup payloads, or raw health history.
- Do not weaken Argon2id, AES-GCM, checksum, or verifier behavior without focused tests.
- Treat service worker changes as security-sensitive.
- Hosted telemetry must never receive BMI values, history, passphrases, keys, backup payloads, or decrypted imports.

## Node runtime security

The project selects Node 24.x for Node builds and Vercel functions. The
adapter sets the function runtime explicitly. The Vercel build checks the
generated function configurations before deployment. Deno remains the
local toolchain.

The Node Runtime workflow runs daily and on demand. It resolves the latest
24.x patch and compares it with the official Node release index. CI also
checks the repository's runtime settings. A failed scheduled run needs
investigation, including checking the Node release index and action logs.

For the first deployment after this change, select 24.x in Vercel Project
Settings under Build and Deployment, then redeploy. Confirm the build log
reports Node 24 and the generated function runtime is nodejs24.x. Vercel
manages the exact patch version. Existing deployments need a new deployment
to pick up this repository's runtime change. Review Node's security advisories
and migrate the major version before Node 24 reaches end of support.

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
