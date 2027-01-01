<!--
  SPDX-FileCopyrightText: 2025-2027 rezky_nightky (oxyzenQ)
  SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial
-->

# zylaxium Engineering Rules

## Line Count Discipline

The zelynic-aligned three-tier LOC law:

- **1000 lines - the hard cap.** Every core code file stays under 1000 lines
  of code. No exceptions, no markers.
- **600 lines - the ratchet.** Any core file at or above 600 lines is recorded
  with its exact count in `scripts/loc-ratchet.json` and may never grow past
  that watermark. A new file crossing 600 fails the gate until its entry is
  added by hand (visible debt in the diff). A file that shrinks below 600
  must have its entry removed in the same change - the debt ledger only
  shrinks, never grows.
- **1000 lines - scripts.** Every `.sh`/`.py` under `scripts/` stays under
  1000 lines (enforced by `scripts/gates/check-scripts-loc.sh`). A script
  that cannot split the same hour self-declares one honest IOU comment:
  `# LOC_EXEMPT: <justification>`.

This rule applies to:

- `*.ts`
- `*.js`
- `*.svelte`
- `*.css`
- other core source extensions if they are introduced later

This rule excludes:

- `*.md`
- `*.txt`
- generated output
- dependency folders
- build artifacts
- `.svelte-kit`
- `.vercel/output`
- `node_modules`
- `dist`
- `build`
- coverage
- `.git`

When a core file approaches a limit, split by domain, component, or service ownership. Do not perform cosmetic slicing just to move lines around.

## Repository Layout - scripts/

The scripts tree follows the zelynic gate discipline: one gate per file, one
wholesale orchestrator, nothing loose at the tree root.

- `scripts/build.sh` - the build/check orchestrator (the one contract:
  the CI lane invokes this script itself, night-stellar-dragon-1)
- `scripts/gate-keepers.sh` - the wholesale non-code orchestrator (the
  numbered-section lane)
- `scripts/setup.sh` - the one-command bring-up (toolchain check, frozen
  install, hook wiring)
- `scripts/gates/` - atomic audit gates, one concern per file (`check-loc.ts`,
  `check-headers.ts`, `check-branding.ts`, `check-pwa-offline-shell.ts`,
  `audit-deps.ts`, `check-dep-bans.sh` - the serde-family lockfile ban,
  the zejtron dep-bans seat)
- `scripts/dev/` - developer tools (the version manager, the measurement
  benches, the audit one-offs)
- `scripts/ci/` - CI-lane helpers invoked by GitHub Actions workflows
- `scripts/lib/` - shared code imported by gates (`audit-core-files.ts`,
  `deno-audit.ts`)
- `scripts/proof/`, `scripts/release/`, `scripts/tests/` - the runtime
  proof harnesses, the release tooling, the script fixtures
- `scripts/audit-allowlist.json`, `scripts/loc-ratchet.json` - gate data
  (the dependency-audit policy, the LOC ratchet watermarks)

New gates land in `scripts/gates/`; new CI helpers land in `scripts/ci/`;
the root keeps only the three orchestrators and the two gate-data files.

## Project Name Casing

The project name is "zylaxium" in every prose context - titles,
headings, documentation, UI strings, comments - with "zbmi" as the
short mark (the PWA short name, the welcome-header suffix, the
deployment host). the capitalised form is legal only inside a longer identifier
token, the all-caps form only attached to an identifier separator or as the
banner titles heading the scripts/ gate files. The recorded
incorrect forms (BRANDING 2.2) are quotable only inside
~~strikethrough~~ quoting.

The retired two-word name is policed in the opposite direction since
night-new-era-1: banned from every living file, legal only in the
historical corpora (the frozen release ledger, the dated audit
records, the IP evidence trail, the asset production log), on the
protocol-anchor lines (the byte-stable data-format constants), and
inside the night-*- task-identifier lineage (BRANDING 2.3).

Enforced by `scripts/gates/check-name-case.py` over every tracked file
and path - nothing excluded, untracked-but-not-ignored files included so
a violation fails before the commit - with `file:line:token` output
(night-improve-8, the zelynic name-case discipline).

## Commit Trailer Law

Every commit message may credit the humans and the owner-built
agents who did the work — and no one else. The law: **a tool
vendor's attribution line never rides a commit.**

- Required: the DCO `Signed-off-by:` line on every commit
  ([.github/CONTRIBUTING.md](.github/CONTRIBUTING.md)).
- Legal: human co-authors, and co-authorship by the owner's own
  agent family (the `oQs-` identities — an agent the owner built may
  co-author).
- Banned: any attribution line that carries a third-party AI vendor
  identity — the vendor's agent name (`Z CLI`, `Claude`, `Copilot`,
  ...) or the vendor's address (`z.ai`, `anthropic.com`,
  `openai.com`, ...), under any attribution key. A session tool that
  appends its attribution by default is told to omit it; the gate
  enforces it mechanically either way.
- Prose is free: naming a tool in the body prose of a commit is not
  attribution and is not policed.

Enforced twice, one implementation
(`scripts/gates/check-commit-trailers.sh`, the zyntralium lineage):
`.githooks/commit-msg` rejects the commit the moment the message is
written (git's own trailer parser plus a scan of every
attribution-shaped line, proven by a 29-case fixture matrix), and
the gate-keepers wholesale seat re-scans every commit of a push in
CI. `--no-verify` is git's own contract — the wholesale seat still
sees the commit before anything ships.

## Build Law — a warning is a failure

Any Rust build that outputs a warning IS a failed build (the owner's
law, no mercy — the zyntralium Build Law lineage). The deny rides
every route the engine compiles through:

- `engine/argon2id/.cargo/config.toml` — every bare local cargo
  route (`cargo build`, `cargo run`, host or wasm target) denies
  rustc warnings there.
- `scripts/ci/wasm-provenance.sh` — the byte-reproducible artifact
  build sets its own `RUSTFLAGS` (the path remaps plus the deny
  appended LAST: a set `RUSTFLAGS` env shadows the config, and the
  last lint-spec wins in rustc, so no caller can re-enable what the
  lane denies).
- The clippy lanes already deny their whole lint surface
  (`cargo clippy --all-targets -- -D warnings` — the ci.yml
  provenance lane and the maintenance sweep); the build law closes
  the plain-rustc half of the contract.

Lint flags do not touch codegen: the artifact digest is identical
with or without the deny, and the provenance digest gate proves it
on every push.

## Rust Toolchain Pin

- `engine/argon2id/rust-toolchain.toml` pins a concrete `X.Y.Z`
  version — never a channel alias (`stable` drifts; a future release
  could silently change the wasm bytes). This is the dormant-mode
  policy.
- The pin must agree with `Cargo.toml`'s `rust-version` (MSRV), the
  maintenance sweep's `RUST_VERSION`, and the security-audit lane's
  toolchain pin — all four surfaces move in the same change
  (`scripts/gates/check-rust-version-sync.sh` fail-closes the drift
  on its three primary surfaces).

## Documentation Disclaimer

- Every living `.md` file carries the stale-data disclaimer at the
  bottom (the `zylaxium-disclaimer` block): source code is the single
  source of truth, docs may go stale, the doc is wrong — not the
  source.
- `CHANGELOG.md` is excluded — a frozen historical record, never
  rewritten (the same exclusion policy as every other gate).
  `scripts/gates/inject-disclaimer.sh --check` enforces the block on
  every wholesale run; `--fix-all` normalizes it.

## Tell Once (no duplication)

Every fact, rule, procedure, and topic lives in exactly ONE document
— its home. Other documents link to the home; they never restate the
content. A section that restates another doc's content is a future
drift point: one copy gets updated, the twin goes stale, and the
reader cannot tell which is true. The disclaimer block covers honest
decay; duplication manufactures it. A summary is not duplication
when it links to the home and adds no second copy of the details (a
one-line pointer with a why, not a paragraph of the same facts).

## Language Discipline

- The repository is English-only: comments, docs, script text, and
  string literals. Chat may be mixed-language; committed artifacts
  never are.
- Non-Latin scripts (CJK, Cyrillic, Arabic, ...) appear ONLY as
  intentional Unicode coverage data or product localization data
  (the i18n UI dictionaries), and the carrying file self-declares
  with a marker comment (the same discipline as `# LOC_EXEMPT:` — no
  hardcoded allowlist, the exemption lives with the file, removing
  it means deleting the comment):

  ```ts
  // NON_LATIN_FIXTURE: <one-line justification>
  ```

- Indonesian vocabulary is the real leak vector (the owner works in
  mixed-language chat) and is banned in every file that does not
  carry the marker — `scripts/gates/check-language.sh` enforces both
  seats on the wholesale run.

## CI Time Budget

Every workflow job declares `timeout-minutes`. The compute law: a job
that runs the gates - build, type-check, lint, tests, audits, the
release machinery - may not set it above **10 minutes**; a CI lane that
cannot finish inside ten minutes is a design defect, not a runner
problem - split the lane, cache the install, or shrink the work.
Scheduled guardians (CodeQL, maintenance, runtime proof) live under the
same ceiling.

The waiter exception: a seat whose runtime is dominated by watching an
external event declares its ceiling explicitly and may exceed ten only
where the comment names the watched window. The three live waiter
seats: the `ci.yml` full-chain job (15 - the check-all chain's own
ceiling), the two maintenance post-ship watchdog jobs (20 - the
watchdog wall plus the platform's merge latency), and the `pr-ship`
merge seat (45 - it waits for five whole review lanes on the head).
Every other job in the tree rides the ten-minute ceiling.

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
