# Changelog

All notable changes to **zylaxium (zbmi)** are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) principles, adapted to the project's `feat / fix / chore / docs / refactor / style` commit conventions. Versions are synchronized from `package.json` via `scripts/dev/version-to.sh`: every bump records the bare version in the `## [Released]` ledger (newest first, the zelynic shape) and splices the release section into the Released area, right after the ledger - pre-filled from the commit history since the previous reachable tag, the complete record (commits a shipped section already records never double-report), with the Unreleased bullets as the fallback when no history range exists. `## [Unreleased]` sits at the bottom of the file and starts fresh after every release. Release tags follow `v<major>.<minor>.<patch>` (a `-<suffix>` marks a pre-release) and match `package.json` exactly.

For the full architectural context behind any release, see [`docs/furthermore.md`](docs/furthermore.md). For dormant-maintenance guidance, see [`DORMANT.md`](DORMANT.md).

---

## [Released]

v80.8.1
v80.8.0
v80.8.0-rc.1
v80.7.3
v80.7.2
v80.7.1
v80.7.0
v80.6.2
v80.6.2-dragon.1
v80.6.1
v80.6.0
v80.5.5
v80.5.4
v80.5.3
v80.5.2
v80.5.2-night.1
v80.5.1
v80.5.0
v80.3.0
v80.3.0-night.1
v80.2.0
v80.1.0
v80.0.7
v80.0.6
v80.0.5
v80.0.4
v80.0.3
v80.0.2
v80.0.1
v80.0.0
v80.0.0-night.2
v80.0.0-night.1

## [80.8.1]

### Changed

- **Internal research: night-ship-auto-1 - the ship lane names the real cause when the merge is policy-prohibited** _(c7d1704)_
- **** _(gpg: Signature made Tue 08 Dec 2026 03:50:15 PM WIB)_
- **** _(gpg: using RSA key B5690EEEBB952194)_
- **** _(gpg: Can't check signature: No public key)_
- **Internal research: night-solid-defense-1 - the verdict summary moves into an mkdtemp'd directory** _(1e848f6)_
- **Internal research: night-solid-defense-1 - the verdict summary goes through /tmp, the engine reads no environment at all** _(8deab63)_
- **Internal research: night-solid-defense-1 - the verdict engine's permission contract matches what the engine does** _(37b12db)_
- **Internal research: night-cyber-blade-1 - the space theme defaults to the oxyzenQ frontier plate and the demo set rides it** _(7688689)_
- **Internal research: night-cyber-blade-1 - the README demo set is re-captured from the running client** _(7e95343)_
- **Internal research: night-cyber-blade-1 - the space wallpaper swaps to the LTS plate** _(304443e)_
- **** _(gpg: Signature made Tue 08 Dec 2026 03:02:59 AM WIB)_
- **** _(gpg: using RSA key B5690EEEBB952194)_
- **** _(gpg: Can't check signature: No public key)_
- **Internal research: night-branch-hygiene-1 - the ship lane deletes the head branch after a green merge and reads the verdict from workflow runs** _(6920334)_
- **** _(gpg: Signature made Tue 08 Dec 2026 01:26:01 AM WIB)_
- **** _(gpg: using RSA key B5690EEEBB952194)_
- **** _(gpg: Can't check signature: No public key)_
- **Internal research: night-ship-auto-1 - the ship lane lands its own pull request once every check run is green** _(01cb704)_
- **** _(gpg: Signature made Tue 08 Dec 2026 01:25:10 AM WIB)_
- **** _(gpg: using RSA key B5690EEEBB952194)_
- **** _(gpg: Can't check signature: No public key)_
- **Internal research: night-ship-auto-1 - the ship lane lands its own pull request once every check run is green** _(fc489e1)_
- **** _(gpg: Signature made Tue 08 Dec 2026 01:15:13 AM WIB)_
- **** _(gpg: using RSA key B5690EEEBB952194)_
- **** _(gpg: Can't check signature: No public key)_
- **Internal research: night-cyber-blade-2 - the funding lane law becomes machine-enforced** _(f95f03f)_
- **** _(gpg: Signature made Tue 08 Dec 2026 01:09:17 AM WIB)_
- **** _(gpg: using RSA key B5690EEEBB952194)_
- **** _(gpg: Can't check signature: No public key)_
- **Internal research: night-cyber-blade-3 - one license spelling everywhere, the headers speak the machine-validated expression** _(447b4cc)_
- **** _(gpg: Signature made Tue 08 Dec 2026 12:56:46 AM WIB)_
- **** _(gpg: using RSA key B5690EEEBB952194)_
- **** _(gpg: Can't check signature: No public key)_
- **Internal research: night-ship-auto-1 - the ship lane lands its own pull request once every check run is green** _(6961d53)_
- **** _(gpg: Signature made Tue 08 Dec 2026 12:10:29 AM WIB)_
- **** _(gpg: using RSA key B5690EEEBB952194)_
- **** _(gpg: Can't check signature: No public key)_
- **** _(gpg: Signature made Tue 08 Dec 2026 12:09:52 AM WIB)_
- **** _(gpg: using RSA key B5690EEEBB952194)_
- **** _(gpg: Can't check signature: No public key)_
- **Internal research: night-depth-cleanup-Z-1 - master depth cleaning, source code is the truth** _(af24208)_
- **Internal research: night-cyber-blade-6 - migrate living project URLs to the oxyzenQ-systems org** _(1985b14)_
- **** _(gpg: Signature made Mon 07 Dec 2026 11:08:06 PM WIB)_
- **** _(gpg: using EDDSA key 825D1B98FC8233A21FDF33266CB3A1E31A796990)_
- **** _(gpg: Good signature from "rezky_nightky (oxyzenQ) <130107241+oxyzenQ@users.noreply.github.com>" [ultimate])_
- **** _(gpg: aka "rezky_nightky [oxyzenQ master] <oxyzenQ@proton.me>" [ultimate])_

### Chore

- **maintenance address catalog weekly** _(85383bd)_
- **maintenance deps weekly** _(7d25dc5)_
- **rust engine maintenance weekly** _(f1c8302)_
- **fix stale copyright header** _(860570f)_

## [80.8.0]

- **release v80.8.0 burn the energy** _(ea342c3)_
- **README's honest-limitations section now discloses the night-res-1 egress contract (night-depth-cleanup-Z-1 follow-up)** — the "Update checks" limitation still described the retired direct-fetch contract: "Update checks contact two public GitHub URLs". Since night-res-1 the browser reads the same-origin `/api/upstream-check` endpoint and the two GitHub reads (the repo's `package.json` and latest commit) happen server-side in the endpoint handler — on the hosted demo GitHub sees the server's IP and timing, not the reader's. The bullet now states the current truth (same-origin page read, server-side GitHub egress, self-hosting egress from your own server) and keeps the accurate halves verified against source: the 12-hour automatic-check throttle (`AUTO_UPDATE_CHECK_INTERVAL_MS`) and the manual About check. Docs-only; no runtime surface touched.

- **The runtime proof lane proves again: five layers of rot removed from the harness (night-depth-cleanup-Z-1)** — the scheduled `zylaxium Guard - Runtime Proof` run of 2026-12-06 failed and stayed unnoticed (weekly cadence, outside per-push CI), and the honest local re-run showed the lane had never survived the Deno migration end to end. (1) `run-proof.sh` exec'd `deno task scripts/proof/run-proof.ts`, but `deno task` resolves config task NAMES only — a path argument dies with `Task not found` (the exact CI log line); it now runs `deno run` with scoped permissions (local file, no remote fetch — the supply-chain gate's unpinned-fetch law, CDP loopback-only). (2) The harness derived its paths from `import.meta.dir`, a Deno-global that is undefined when the project runs under node-compat mode — replaced with the standard ESM `fileURLToPath(import.meta.url)`. (3) The cleanup `finally` called `kill()` bare, and an already-exited child made the process layer throw a TypeError that REPLACED the real rejection — both kills are guarded now, so cleanup never masks the failure it cleans after (that mask is exactly why the first local re-run showed only `Child process has already terminated`). (4) `launchChrome` repeated the binary path inside `args` (the node spawn convention this file was ported from), which made the binary path a positional URL, which together with `about:blank` gave headless-shell two targets and an instant `Multiple targets are not supported` death — `Deno.Command` does not repeat the program. (5) The P2 egress claim still measured the OLD app contract, counting page-level GETs to the github hosts — the night-res-1 proxy moved both upstream reads behind the same-origin `/api/upstream-check` endpoint, so the claim now measures the current truth: exactly one same-origin read, ZERO page-level github GETs (a stricter assertion than the old pair count), every other request allowlisted. Measured, not promised: `deno check` clean on the harness, and the full harness against the production build in the pinned chrome-headless-shell returned **PROVEN (19/19 claims)** with the report written (P2 detail: 56 requests, 1 same-origin upstream-check read, 0 page-level github GETs). Closed in the same sweep: the i18n dictionaries' cross-locale drift — ja and zh each missed the five `crypto.unlock_*` keys and `pwa.updating`, so a ja/zh reader saw English in the unlock dialog and the update toast; all four locales now carry exactly en's 460-key set, verified programmatically (id/ja/zh EXACT). The sweep's remaining hits are honest history, not drift: the audit documents' path references predate the tree they describe and each carries its own snapshot note — records are preserved, never rewritten — and zero TODO/FIXME markers and zero commented-out code blocks were found in the tracked tree. `test:fast` 62 files / 743 tests, proofs vitest 45/45, eslint and svelte-check zero, format green.

- **The floating window serves the commit title, not the ledger dump (night-ux-2)** — the changelog float used to pour each ledger bullet's full wrapped text into the panel: the reader scrolled walls of prose where the release history should have been a scannable list, and the panel's 520px lease made every entry a ~150-character wall. The parser now derives a `title` field per entry — the lead before the ledger's `—` explainer separator (the whole redacted body when a bullet carries no separator: nothing invented, nothing cut mid-sentence, and the split stops at the FIRST separator so an explainer with its own dashes stays intact) — passing the same identity redaction as the text (the ship-path law covers every field the bundle carries). `ChangelogFloat.svelte` serves `entry.title` per entry, the digest pills riding under it as the provenance; the entry data keeps both fields, only the UI's choice changed, so nothing is dropped from the ledger or the bundle. Verified: four new title-law tests (lead split, separator-less fallback, first-separator-only, title identity redaction) plus every entry-shape assertion updated to the three-field record — 26/26 changelog tests, `test:fast` 62 files / 743 tests, svelte-check and eslint clean, format green; and the dev-served app proved live in a headless browser — the opened dialog reads one title line per entry (with the sha pills) and zero wrapped ledger paragraphs. Runtime UI change; no data format, storage schema, or CI config touched.

- **CI health: the publish gate's key import is cwd-proof (a `cd payload` stranded the relative path)** — the third failure of the re-tagged `v80.8.0-rc.1` run (and the first in `publish`: `validate-tag`, `build`, and `sign` were all green — the checkout-first fix from the previous entry is proven on CI) died at the re-verify step's `gpg --import` with `can't open '.github/keys/oxyzenq-lts-public.asc': No such file or directory` 15 seconds in — while the key-file guard, the 10-file inventory, and ALL THREE digest lanes had already passed. The ordering tells the whole story: the step checks the keyfile from the workspace ROOT (relative path — fine), then `cd payload`s for the checksum files (their recorded names are bare, so `sha512sum -c`/`b3sum -c` must run inside the directory) and never cds back, and the import still referenced the RELATIVE `KEYFILE` — resolved from `payload/`, where no key exists. `sign` was immune because its verify step never cds (everything is prefixed `payload/` from the root). Fix: `KEYFILE="${GITHUB_WORKSPACE}/.github/keys/oxyzenq-lts-public.asc"` in the publish re-verify — absolute on purpose, immune to any future `cd`, with the reasoning in a step comment naming why `validate-tag` and `sign` stay relative (they never change directory). Proof, real bytes end to end: the exact run block was extracted from the workflow into a harness with a real workspace (the committed public key, real archives with genuine sha512/b3sum/shake256 lanes, real gpg) — the pre-fix variant reproduces the CI failure byte-for-byte (`can't open '.github/keys/oxyzenq-lts-public.asc'`), the fixed variant imports the real key (`imported: 1`, primary `9877FF11433117A3`) from inside `payload/` and proceeds to the signature loop; workflow yaml parse + `bash -n` over all run blocks green. CI-config only; no runtime surface touched.

- **CI health: the release lane's public key ships as a committed file (stale `RELEASE_GPG_PUBLIC_KEY` retired)** — the tag-push run for `v80.8.0-rc.1` failed closed in `validate-tag` with `RELEASE_GPG_PUBLIC_KEY is not set (repository secret or variable)`: the lane still demanded a third manual setup item although the owner had already set exactly the two secrets the signing spec allows (`GPG_SUBKEY_SEC` / `GPG_SUBKEY_PW`), and a public key is public material that has no business living in the secrets namespace. The armored LTS public key is now committed at `.github/keys/oxyzenq-lts-public.asc` (master `42A3798A67CAA831A6B3A9269877FF11433117A3` + all three subkeys including SIGN-CI `04A4E2E83F008DB5EDD3E3C8FE651912005874A7`, byte-sourced from keys.openpgp.org at the pinned master fingerprint — expiry and capability shape match the owner's key listing: A `82250FCA…` to 2029-12-01, S `6CB3A1E3…` to 2028-12-01, SIGN-CI to 2029-12-05). All three workflow consumers (`validate-tag`, the `sign` job's postcondition verify, the `publish` job's re-verify) import the file from the tagged commit — `validate-tag` from its existing checkout, `sign`/`publish` through a sparse checkout of `.github/keys/` with `persist-credentials: false` — and every import stays pinned to the master fingerprint, so a wrong or foreign key file fails the lane closed exactly as a wrong secret would have. Proof, on real bytes, not a synthetic replay: the fetched public key verifies the owner's actual pushed tag — `git tag -v v80.8.0-rc.1` returns `Good signature from "rezky_nightky [oxyzenQ master]"` with the primary-fingerprint pin passing (the historical `v80.7.3` tag shows "No public key" under the LTS key, as expected for a tag signed by the retired pre-LTS identity — the lane governs new tags only). Docs synced so nothing goes stale: `.github/RELEASE.md` (the secret table is now exactly two rows, the committed-key contract documented, the retired name marked dead), `docs/INNOVATIONS.md` §35 (the tag-signing binding rewritten to the committed certificate), `docs/AUDIT-SEC-2026-11.md` (a dated 2026-12-07 snapshot note; the historical `RELEASE_GPG_PUBLIC_KEY` citations are annotated, never rewritten), and README's release-verification block now points at the in-repo key path. CI-config + docs only; no runtime surface, data format, or asset touched.

- **The at-rest race the release battery caught: a stale seal could overwrite the IndexedDB truth after rapid same-key writes (night-focus-2b's forensics did their job)** — the second failure of the `v80.8.0-rc.1` tag-push run was not CI noise: `test:ci` (the full battery, which unlike `test:fast` runs the crypto suite) caught the `crypto-at-rest` test "writes only the latest value to the mirror under rapid same-key writes" failing with the `night-focus-2b` trace forensics printing exactly the write order behind the mirror divergence: `SEAL len=148 → LS → IDB → SEAL len=74 → IDB` — the SECOND write's seal landed (mirror + truth), then the FIRST write's seal resolved later and overwrote the IndexedDB truth WITHOUT touching the mirror, leaving the two layers sealed to different plaintexts. Root cause in `storageSet()`'s sealed-write path (`src/lib/utils/storage.ts`): the mirror sequence token is taken synchronously at call time (call order — correct), but the IndexedDB enqueue sat OUTSIDE the mirror gate, inside the seal's `.then` — so enqueue order followed seal-RESOLUTION order, and a stale seal resolving last became the per-key write queue's "latest" job (a fresh global sequence number) and passed the queue's superseded-job skip. The fix is one gate: the same call-order token now guards BOTH persistence layers — a write superseded at call level lands nowhere, whatever order the seals resolve in; the per-key IDB write queue stays as defense in depth for the writes that pass the gate, and the false invariant comment in `at-rest-state.ts` ("IndexedDB ordering is enforced separately by the write queue" — true for synchronous enqueues, false for enqueues from a `.then`) is rewritten to the actual law. Honest scope note: the divergent state self-heals on the next storageSet() for the key (the cache serves the latest plaintext), but the truth store could persist a stale envelope across sessions until then — a real data-integrity bug in production since the sealed-write path landed, surfaced once in CI by timing luck. Verified: the crypto-at-rest suite 8/8 consecutive full-file runs green (28/28 tests each, ~55s per run) on the fixed code; `test:fast` (its exclusion of `**/crypto*.test.ts` is why the local fast lane never saw this) green 62/62 files; svelte-check and eslint clean on the touched files. Runtime fix; no data format, storage schema, or CI config touched by this bullet's fix.

- **CI health: the release lane's key checkout runs first (a later sparse checkout wipes the workspace)** — the first failure of the re-tagged `v80.8.0-rc.1` run was self-inflicted by the committed-key change: the `sign` job's new sparse checkout of `.github/keys/` sat between signing and verification, and `actions/checkout` **wipes the workspace it initializes** — the log shows `Deleting the contents of '/home/runner/work/zylaxium/zylaxium'` erasing `payload/` with the two archives and the detached signatures written 0.2s earlier, so the postcondition verify died on `gpg: can't open 'payload/zylaxium-source-v80.8.0-rc.1.zip.asc': No such file or directory` (17s in, before publish could even inherit the same bug). Fix: the checkout step moved to be the FIRST step of both `sign` and `publish` — before any payload or signature download lands in the workspace — with the wipe-order reasoning documented in the step comment; the publish job's duplicate block was removed and the interrupted fail-closed-gate comment restored. Both jobs now read: checkout → download payload/signatures → validate → sign/verify, and `validate-tag` is untouched (its full checkout was already first). Workflow syntax re-verified locally: yaml parse (4 jobs), `bash -n` over all 22 run blocks, zero `RELEASE_GPG_PUBLIC_KEY` references, one reader per signing secret. CI-config only; no runtime surface touched.

## [80.8.0-rc.1]

- **CI health: restore the FUNDING.yml document-start marker (night-cyber-blade-4 follow-up)** — the typo-fix commit `0f8115f` accidentally dropped the `---` document-start marker while rewording `.github/FUNDING.yml`, and the yamllint section of the wholesale gate (`document-start: present: true`, `--strict`) has been red on `main` since: reproduced locally (`10:1 missing document start "---"`), confirmed in the CI log for `0f8115f` and every commit since, with the Gate-keepers lane green on its parent `80aadc4`. The one-line marker is restored (prettier's canonical form: no blank line after it); `yamllint -c .yamllint --strict .github/` is clean again, `format:check` stays green, and the GitHub funding schema still reads `open_collective: oxyzenQ-systems`. CI-config only; no runtime surface touched.
- **The instant interface: pager switch and every content entrance land on the same frame (night-cyber-blade-4)** — the navigation feel moved from "animated" to "instant" end to end. Section switching (swipe, wheel, nav tab, hash) previously ran the `pagerSpring` transition — a 260-360ms slide-scale-fade per switch, plus a 300-420ms `is-switching` body-class window that froze input behind `goTo()`; a full-tree sweep proved the class was write-only (no CSS rule and no script ever read it), so every navigation paid a pure latency tax for nothing. The `{#key}` block in `PagerSections.svelte` now swaps the section DOM in a single update with no in/out transition, and `goTo()` carries no lockout window: navigation lands on the same frame on every device tier. The reveal layer followed: the staggered `fadeInUp`/`scaleIn`/`slideIn` entrances with 0.15-0.45s delays across `results.css` and `data-cards.css` (the BMI explanation card alone waited 0.95s to become readable), the 0.8s `hero-enter` that held the LCP element at `opacity: 0`, the skeleton card entrance, the language icon pop, the sparkline tooltip pop, the debug panel slide-up, the share toast fade, and the 250ms PWA offline badge fade all render fully visible in the same paint as the swap. Removed with the path: `src/lib/utils/pager-spring.ts`, the `PAGER`/`SPRING` config constants, the `skipSwitching` option, the switching timer, and their test blocks; `docs/INNOVATIONS.md` section 16 is rewritten from the spring design to the instant-switch law. Deliberately kept (and stated why, so the next audit does not re-flag them): loading-state motion (shimmer, spinners, the reduced-motion spinner override) and value tweens (BMI count-up, gauge stroke fill, the jelly-scroll rubber-band physics) — they communicate progress or data or scroll state, they never gate visibility. Verification, honestly scoped: `scripts/build.sh check-all -q` ran the 15 fast stages green inside the two-minute budget (format, 11 audits, deno-audit, type-check, lint) and was cut off at the heavy `test:ci` battery per the local-run policy — CI's lane; `test:fast` 62/62 files and 739/739 tests green; `svelte-check` 0 errors 0 warnings; eslint 0 warnings on every touched file; `gate-keepers.sh` 11 passed / 0 failed / 5 named tool skips (shellcheck, yamllint, actionlint, codespell, signature assets — pre-existing sandbox tool gaps on surfaces this change does not touch). The benchmark honesty rule applies again: the tree ships no visual/performance harness (no density, frame-entropy, fps, or dirty-cell instrument — the only benches are the crypto lanes `chain-bench`/`kdf-bench`), so a 10s A/B would measure nothing — skipped, not forgotten. Runtime surface: navigation and content reveal timing only; no data format, storage contract, asset, or CI config touched.

- **Final verification wave: the LTS signing lane and the one-purple law hold the full local gate matrix (night-cyber-blade-3)** — the closing pass re-proved the two landed blades against the whole local instrument, honestly scoped: `build.sh check-all -q` with the pinned Deno 2.9.8 ran 15/15 fast stages green (format, deps, supply-chain, loc, scripts-loc, headers, proof-manifest, version-sync, release-ledger, branding, signature, pwa-offline, deno-audit, type-check, lint) inside the two-minute budget and stopped at the heavy test battery per the local-run policy (the full battery and the production build are CI's job — and CI's full `build.sh check-all` lane answered green on both commits); `gate-keepers.sh` reached 16 passed / 0 failed / 0 skipped with the BLAKE3 lane closed: the sandbox gained a python-backed `b3sum` shim (byte-compatible with the canonical Rust CLI — the gate's own cross-checks prove it: all 18 signed assets verify and the provenance generator's stdin-mode D2 digest agrees with the committed constants), so the previously skipped signature-assets section now actually runs. The benchmark question is answered with the project's own honesty rule: the tree ships no visual/performance harness (no density, frame-entropy, fps, or dirty-cell instrument — the only benches are the crypto lanes `chain-bench` / `kdf-bench`), and neither blade touched a surface those benches measure (blade 1 is CI workflow + docs; blade 2 is CSS comments), so an A/B run would measure nothing — skipped, not forgotten. CI verdicts on both landed commits: zylaxium Guard CI, Gate-keepers, CodeQL, Docs, and Proofs all green on `b5b284d` and `6623960`. Verification-only wave; the working tree changes by this entry alone.
- **One-purple law verification wave: the last stale hue citations in the token comments (night-cyber-blade-2)** — the end-to-end branding re-audit of the Open Collective / `#A855F7` migration found the migration itself complete on every living surface (README badge row and footer, `.github/FUNDING.yml`, `package.json` funding endpoint, `COMMERCIAL_LICENSE.md` Payment — zero Ko-fi strings outside the frozen release history; the one binary hit is random PNG bytes, verified with `strings(1)`), and dug up the residue the migration could not see: the token-family comment headers in `src/styles/tokens.css` still cited the retired hues the one-purple law abolished — `Violet (139,92,246)` above values that are `rgba(168,85,247,…)` alpha steps, the same contradiction on the Plum and Neon-purple ladders, and the empty Indigo/Magenta/Orchid family slots citing dead RGBs with no rungs beneath. The headers now state the truth the file implements: purple ladders are alpha steps of the brand purple `(168,85,247)`, empty slots are family placeholders with the retired hue noted as converged. Plus one factually wrong hex citation fixed: `--violet-300-solid` renders `#c4b5fd` (the value every consumer — DebugPanel, ChangelogFloat, UnlockLedgerFloat, the focus outline — actually uses) while its comment claimed the retired `#d8b4fe`; the comment now names the real hex, the value is untouched, so zero visual change by construction. The sweep also machine-checked every rgba/comment hex pair in the file (29 pairs, 0 mismatches after the fix), re-ran `audit:branding` (passed), and confirmed both shields badges render with `#a855f7` on `labelColor=111827` and the collective answers HTTP 200. Comment-only change; no runtime surface, data format, or asset touched.
- **The LTS release signing pipeline: isolated SIGN-CI signing lane (night-cyber-blade-1)** — the release channel now signs its own artifacts, under the owner's new LTS GPG identity, with the signing material confined to one job that cannot publish. `release.yml` split from two jobs into four trust boundaries: `validate-tag` (the tag gate — now pins the imported public key at the LTS master fingerprint `42A3798A67CAA831A6B3A9269877FF11433117A3`, so a key swap under the same secret name is detected, not trusted), `build` (archives + the three-digest sidecar set, read-only token, zero signing material), `sign` (a separate ephemeral runner behind the protected `release` environment — the only reader of the new `GPG_SUBKEY_SEC` / `GPG_SUBKEY_PW` secrets; not a blind signer: it re-validates the payload against tag-bound filenames and all three digest lanes before importing any secret, imports only the SIGN-CI subkey selected explicitly by full fingerprint `04A4E2E83F008DB5EDD3E3C8FE651912005874A7`, asserts the imported shape on the colon records — no usable primary secret, exactly one usable signing subkey — detach-signs both archives armored with the passphrase via `--passphrase-fd 0`, verifies every signature against the public certificate with `Good signature` plus the `VALIDSIG` pins, and wipes its temporary GNUPGHOMEs in an always-running cleanup step), and `publish` (the only writable token — it re-verifies the whole release set on its own runner before uploading, attests the archives through the OIDC transparency log, and carries the two `.asc` signatures onto the release page). The workflow default dropped to `contents: read` with a per-ref concurrency group; the trigger stays tag-push-only, so no `pull_request_target` surface ever exists. The signing-lane logic was proven end-to-end before landing: a synthetic LTS-shaped identity (ed25519 certification-only master + passphrase-protected signing subkey, exported per-subkey the owner-ritual way) replayed every assertion on gpg 2.4.7 — shape assertions, pinned signer, `VALIDSIG` anchors, and the negative proofs (tampered payload, foreign bytes, wrong-fpr signer selection, foreign-subkey pin rejection) all fail closed as designed. Docs synced to the new lane: `.github/RELEASE.md` (the pipeline map, the maintainer secret-setup table with the mandatory `!` export form, the artifact table's `*.asc` row, the verify-a-release block), README Release Verification (the three-way channel binding), SECURITY.md provenance section, INNOVATIONS §35, and a dated snapshot note on AUDIT-SEC-2026-11 §4 (annotate, never rewrite, the 2026-11 record). Manual owner steps remain by design: set `GPG_SUBKEY_SEC` / `GPG_SUBKEY_PW` on the `release` environment (or repo secrets) and point `RELEASE_GPG_PUBLIC_KEY` at the LTS public key — the lane fails closed until both are in place. CI-config only; no runtime surface, data format, or asset touched.
- **Rebrand residual sweep: README brand surfaces and dev-tooling identifiers (night-new-era-1, verification wave)** — the end-to-end rebrand audit found the last living brand surfaces still carrying the pre-rebrand word and moved them to the zylaxium family: the README hero (`<h1>` and the logo alt text; the frozen master filename keeps its `bmi-` prefix by design, BRANDING §3.1), the three brand headings (`Why bmi?`, `What makes bmi sharp`, `What bmi IS`), the philosophy and never-be prose, the vs-typical-tools table row, the clone command (`cd bmi`), the fork-clone URL in `.github/CONTRIBUTING.md`, the dormant-mode callout, and the funding-policy crypto warning (now name-neutral: "published for this project in the past"). The dev-tooling identifiers were renamed to the legal identifier family (BRANDING §2.1): `deno task bmi-update-version` and the `bmi-bump:*` aliases are now `zylaxium-update-version` / `zylaxium-bump:*` across `package.json` and the six living references (README Core Scripts and Versioning, DORMANT.md, docs/furthermore.md, `.github/CONTRIBUTING.md`, `.github/RELEASE.md`). Everything that stays carries a reason, not neglect: the single word `bmi` in metric context (the app measures BMI), the byte-stable protocol anchors (`bmi-at-rest-v1` envelope, `bmi-encrypted-v3` backup format, the ledger genesis seed and witness HKDF info), the storage-key and Web Lock data contracts (`bmi.history`, `bmi-ledger-write` and siblings), the metric-domain module and component names (`bmi-history.ts`, `BmiForm`), and the npm search keywords. Verified with `scripts/gates/check-name-case.py` (376 files, 0 violations), gate-keepers (15 passed, 0 failed, 1 tool skip), prettier, and a full-tree brand-sense sweep of every living `.md`: zero unaccounted residuals remain outside the legal historical/anchor/data-contract classes. Docs and dev-tooling only; no runtime surface, data format, or asset touched.
- **Funding lane migration: Ko-fi to Open Collective (night-cyber-blade-2)** — the public financial-support channel moved from Ko-fi to Open Collective (`https://opencollective.com/oxyzenQ-systems`) across every living surface: the README badge row and Support section, `COMMERCIAL_LICENSE.md` (Payment), `.github/FUNDING.yml` (`opencollective: oxyzenQ-systems`), and the `package.json` funding endpoint (the masked signature field untouched). The collective slug was verified live before landing: the bare `oxyzenQ` handle does not resolve (HTTP 404) and the `oxyzenQ-systems` collective answers HTTP 200, so every lane points at the resolvable page. The README support badge now carries the brand purple `#A855F7` — it previously used the stale `#7C3AED` violet, violating the one-purple law `src/styles/tokens.css` enforces — and the README footer copyright line was synced to the `2025-2026` range every SPDX header already uses. `BRANDING.md` §4.2 was rewritten to declare the actual accent law: every purple family converges on `#A855F7` (alpha ladders `rgba(168,85,247,…)`, light tints `#C084FC`/`#E9D5FF`), replacing the stale Indigo `#6366F1` / Violet `#8B5CF6` claim that no longer matched the tokens file. Docs-only change; no runtime surface, data format, or asset touched.
- **The estate rebrand: zylaxium (night-new-era-1)** — the project is now **zylaxium (zbmi)**, retired the generic two-word mark, and moved every living surface in one atomic change. The name law (BRANDING 2.1/2.2/2.3, RULES, `scripts/gates/check-name-case.py`) now polices the new prose/short/caps families AND the retired name, which survives only in the frozen release ledger, the dated audit records, the IP evidence trail, the asset production log, the three byte-stable protocol anchors the installed base depends on (the ledger genesis seed, the witness HKDF info, the at-rest verifier plaintext), and the `night-*-` task-identifier lineage. The provenance depth matrix was regenerated for the new manifest truth and re-signed under a rotated Ed25519 publisher key — the offline signing seed never enters the repository, the rotation is a visible, auditable gate-pin diff, and the authors layer plus the masked signature fields on both manifests are byte-identical to the previous release. The Argon2id engine crate is renamed `zylaxium-argon2id` and its rebuilt wasm artifact is byte-for-byte the committed digest (the provenance lane re-proves it on every push). The release artifacts, the CI guard family (`zylaxium Guard`), the share surfaces, the PWA manifest, the offline shell, and the share-image filename pattern carry the new name; the deployment host moves to `https://zbmi.vercel.app`; the welcome header reads `zylaxium (zbmi)`; the premium white token is `--zylaxium-white`; the demo screenshots are renamed with unchanged digests (`assets/signature.b3sum` re-verified). The frozen logo master and its asset lineage are untouched (BRANDING §3/§8). The repository slug follows the owner's rename (`github.com/oxyzenQ/zylaxium`) across every living surface — the package metadata, the README/clone and attestation commands, the upstream-check proxy's two GitHub endpoints, the About/Settings repository links, and the -V source line — while the historical records keep the URL they were written with (the old host redirects).
- **Real Experience hardening (night-res-1)** — the three field RES drags the Vercel Speed Insights data pointed at are fixed with lab proof. The hero entrance no longer waits for hydration: the whole hero shipped at `opacity: 0` until `onMount` plus a `requestAnimationFrame` flipped the animate flag, so a cold mobile load stared at an empty page shell (the only LCP-eligible element was a pager tab button); a plain 0.8s CSS fade-up paints the same visual with the first HTML. The tab favicon no longer downloads the 512 master (247 KB, fetched twice per load together with the manifest's own 512 entry) — it serves the 128 master, halving cold-load transfer (~1011 KB → ~498 KB desktop, ~1030 KB → ~517 KB throttled mobile). The two variable fonts are preloaded from the SSR head via vite `?url` imports, closing the fallback-to-Inter re-layout window that fed field CLS. Verified on a CDP harness against the production build: throttled mobile (4x CPU, ~3 Mbps) shows the full hero at 1s where the pre-fix build showed an empty shell, the LCP candidates moved to real hero content (subtitle block, then the avatar image), and CLS measured 0 across profiles. _(170a4e3, 890b0e0, 8604fad)_

- **Upstream check proxy + idle chunk prewarm (night-res-1, second wave)** — the two field drags the Vercel Real Experience data still pointed at are closed with lab proof. The update check no longer fires the two cross-origin GitHub GETs from every client: `api.github.com/repos/oxyzenQ/bmi/commits/main` is rate-limited per IP (60 unauthenticated requests/hour) and regularly answered HTTP 403 on shared egress — reproduced live in the CDP bench against the production build. The client now reads one same-origin endpoint (`/api/upstream-check`, `src/routes/api/upstream-check/+server.ts`) that fetches both upstream sources server-side with a 4s timeout and an edge-cache contract (fresh `s-maxage=300` aligned with the 5-minute upstream convergence window, `stale-while-revalidate=86400`, degraded answers cached 30s so a hard rate-limit cannot become a thundering herd from every region); a whole cache region amortizes one upstream fetch per freshness window instead of one per visitor, and the production CSP drops both GitHub hosts from `connect-src` — the page no longer contacts them at all. The calculator chunk no longer costs the first navigation anything: the loaders expose `prewarmOnIdle()` (browser-only, data-saver aware, `requestIdleCallback` with a timeout bound, silent on failure) and the page schedules it in `onMount`, so the chunk fetch and module compile move out of the interaction window. Re-benched on the CDP harness (trusted taps, service worker blocked to isolate the page-level mechanism from the precache): chunks-on-tap 6 → 0 on both profiles, tap-to-form 109 → 72ms desktop and 322 → 253ms mobile (4x CPU, ~3 Mbps); load-path FCP/LCP/CLS unchanged (CLS 0 across profiles). Five new unit tests pin the snapshot mapping (matching, newer, degraded, non-ok, malformed). _(58aaa7b, b26e45d)_

- **Runtime migration: Bun → Deno (night-migrate-1)** — the toolchain now runs on Deno `2.9.8` end to end: `.tool-versions` pins it, CI installs it with a SHA-pinned `denoland/setup-deno` and `deno install --frozen`, `deno.json` bridges the npm script surface (`deno task ...` resolves every `package.json` script), and `deno.lock` is the committed lockfile the weekly maintenance lane refreshes (`deno update --compatible --lockfile-only`) before the audit gates (`deno task audit:deps`, `deno audit`) vote on it. The A/B benches (`chain-bench`, `kdf-bench`) run under `deno run`, the deno audit gate is color-proof, CI generates the SvelteKit sync surface, and the stale `setup-node` release pins are healed. Zero-residue sweep: no bun runtime reference survives in live code, scripts, workflows, hooks, or live docs — the dated release history and November audit reports stay verbatim on purpose, with a migration annotation attached where their method records still matter. CI green across all five lanes on the landed chain. _(510beff, 88120f4, f918943, 3ca236b, bf7d7e6, faa7cae, 1300b6c, c2eac05)_

- **Master depth cleanup (night-depth-cleanup-Z-1)** — closed the one staleness cluster the kit-3 migration left behind: the five live-doc references to the pre-split `src/service-worker.ts` path (README project layout, DORMANT.md maintenance law, INNOVATIONS.md PWA-shell entry and dependency chain, furthermore.md service-worker section) now point at the real `src/service-worker/index.ts` project, and the November 2026 security audit record carries a snapshot note (added 2026-12-01) explaining the move, matching the AUDIT-2026-08 precedent of annotating rather than rewriting dated records. Verified zero residual: no TODO/FIXME markers, no commented-out code blocks, all `src/` and `scripts/` path references in live docs resolve, README count claims (18 styles, 4 locales) verified against the tree.

- **Depth-hardening gems audit (night-depth-hardening-gems-1, night-zen-lts-Z-3/Z-4)** — added `docs/AUDIT-DEPTH-GEMS-2026-12.md`: the five-category LTS cross-check with per-area peak verdicts and their laws. One actionable gem found and fixed: the IndexedDB connection lifecycle now yields on `versionchange` (a stale held connection would have deadlocked every background tab on the first future `DB_VERSION` bump; zero behavior change at version 1, pinned by a three-case battery). Dragon hunt verdict: no zombie code on the audited surface; dormant tested surfaces are recorded so future audits do not re-flag them.

### Changed

- **Public funding policy finalized (night-business-1)** — the owner's payment
  policy is now stated in the repository itself: Ko-fi is the only public
  financial-support channel; no public cryptocurrency address exists. A permanent
  warning was added for every visitor who has seen this project before: never send
  money of any amount to any previously published crypto address — those wallets
  were removed, have no owner, and funds sent there are unrecoverable.
  Cryptocurrency donation or license-payment requests route privately through
  oxyzenQ@proton.me. Documented in `README.md` (Support), `COMMERCIAL_LICENSE.md`
  (Payment), and `.github/FUNDING.yml`. A full sweep confirmed the working tree
  carries no crypto address of any format.

### Fixed

- **cross-spawn advisory (GHSA-ghv9-86vm-4v8m, critical)** — the audit gate
  flagged the freshly published cross-spawn advisory (command injection when
  spawning batch files on Windows) against the resolved `7.0.6` pulled in by
  eslint's `^7.0.6` range. Added `cross-spawn: ^7.1.2` to the `overrides` map
  (the established remediation pattern: cookie, tar, brace-expansion) and
  regenerated `bun.lock`; the lock now resolves `7.1.2` with an integrity
  checksum. `bun audit` reports zero advisory records and the supply-chain
  manifest gate passes.

### Documentation

- **Internal security audit (night-internal-audit-1)** — added `docs/AUDIT-INTERNAL-SECURITY-2026-12.md`: the internal malware/spyware/ransomware audit of the full working tree. Verdict: no malware, spyware, ransomware, or hidden exfiltration; the four-channel egress inventory, the consent-gated encryption analysis (why the crypto stack is not locker behavior), the supply-chain/CI/Rust/secrets sweeps, and the re-verification commands are documented with file-level anchors. Referenced from `README.md` and the docs index.

## [80.7.3]

### Changed

- **release v80.7.3 an honor to curiosity** _(a3a8685)_
- **Internal research: the 80.7.2 ledger section records its own release commit (night-release-1)** _(2b1353c)_
- **** _(gpg: Signature made Mon 30 Nov 2026 09:56:40 PM WIB)_
- **** _(gpg: using EDDSA key 2B52187D2AB618A7591D45C9C7F8B07418899C4E)_
- **** _(gpg: aka "Rezky Cahya Sahputra (cosmic dragon) <130107241+oxyzenQ@users.noreply.github.com>" [ultimate])_

## [80.7.2]

### Changed

- **release v80.7.2 an honor to curiosity** _(33ffb1b)_
- **Internal research: the engine toolchain rides the zelynic 1.98.1 pin (night-pin-1)** _(bbbe40e)_
- **Internal research: the modal fleet holds its designed lease (night-ux-1)** _(7ec8a39)_
- **Internal research: the release ritual tags the heal commit, not the bare release commit (night-ux-1)** _(fae1e75)_
- **Internal research: the release-ledger gate rides the full CI fleet (night-ux-1)** _(ee9086a)_
- **Internal research: the floating changelog serves the ledger with precision (night-ux-1)** _(c8f2716)_
- **Internal research: the ledger records the release lines the dead hook skipped (night-ux-1)** _(9b98da7)_
- **Internal research: the release-line hook gains its executable bit (night-ux-1)** _(2329e97)_
- **Internal research: the release-line heal sweeps every reachable release section (night-ux-1)** _(baca792)_
- **Internal research: the dormant guide rides the new ship law (night-simple-2)** _(3e1373a)_
- **Internal research: the release action pin rides its fresh release (night-simple-2)** _(2f28620)_
- **Internal research: the maintenance decision counts committable changes only (night-simple-2)** _(b0fd546)_
- **Internal research: the maintenance ship lane rides the owner's PAT (night-simple-2)** _(1c9a3f1)_

### Chore

- **maintenance address catalog weekly** _(596a82f)_

## [80.7.1]

### Changed

- **release v80.7.1 an honor to curiosity** _(9a4ddf5)_
- **Release notes go default** — the release lane's custom changelog generator is retired (night-simple-1): the "Generate changelog" step with its prerelease/stable tag-span filter no longer runs, and the release page renders GitHub's native auto-generated notes — the same "What's Changed" list every GitHub project shows, with zero custom code to maintain. The tag-signing, draft-immutable, three-digest sidecar and attestation contracts are untouched.

### Fixed

- **Headers gate compliance** — the honor note (`an-honor-to-curiosity.md`) now carries the masterclass SPDX header block (copyright line plus the `AGPL-3.0-only OR Commercial` expression), so `audit:headers` and the full `check-all` gate pass on the moved `v80.7.0` tag.
- **Release lane static build** — the "Build static project" step no longer hard-fails when `svelte.config.js` is absent: the kit 3 owner decision moved the whole kit config into `vite.config.ts`, so the legacy config backup/restore in the release build is now conditional and the `prerender = true` injection into `+layout.ts` alone carries the static build contract. Verified locally: the prerender build completes green with no legacy config file on the tree, and the cleanup path restores the tree state either way.

### Chore

- **Demo asset refresh** — re-captured all five demo screenshots (welcome, empty gauge, active gauge, calculator results, BMI snapshot) from the current v80.7.0 build, so the README demo section shows the shipped logo master and the `Stellar v80.7.0` footer instead of the stale `v80.0.0-night.2` branding. The capture states mirror the previous demo ledger exactly (gauge `20.45` normal, snapshot `26.86`/`21.37`/`22.00` at `79%`, BMI prime `0.82`). `assets/signature.b3sum` and the signature-assets.md table rows moved in the same commit as the bytes, per the documented brand-surface refresh policy.

## [80.7.0]

### Added

- **release v80.7.0 learning, into the darkness** _(5a80243)_
- **Runtime proof claim P17 — the install flow joins the real-browser battery** _(night-silent-2)_: the production build serves a Chrome-installable manifest (the shell-declared link resolves, every icon decodes to its declared PNG size, the 192+512 any pair and the maskable tier ride, display is standalone, the service worker is live). The claim set reads nineteen (P1a–P17) across README, DORMANT.md, and furthermore.md.

### Changed

- **The export warning reads smoothly again** _(night-read-1)_: the floating export window glued two sentences together — "…permanently inaccessible.Do not lose your passphrase" — because the compensating space sat in markup where Svelte's whitespace condensing eats it after prettier reflows the block; the sentence gap now lives as a CSS `::before` space on the highlight (surviving prettier, the compiler, and minification verbatim), and a full text + typography audit found no other join bug across the four locales (the CJK strings are correct spaceless typography) and confirmed every font stack stays token-driven (Inter, JetBrains Mono).
- **The master identity governance lands** _(night-art-1)_: the owner's immutable-master LTS standard is adopted for the brand surface — the selected master is declared permanently frozen, the superseded artwork (the square original master, the first z pick with its rounded landing, the final raw pick) is preserved byte-exact from git history under `IP-EVIDENCE/` with original filenames, and the provenance trail (`timeline.md` + `SHA256SUMS.txt`) records the lineage with verified digests; the landing state itself was independently re-verified (18/18 BLAKE3 through the canonical CLI and a second implementation, pixel probes, three-way disk-manifest-docs match).
- **The Evidence Hash Standard lands** _(night-art-1b)_: the IP-EVIDENCE trail's integrity manifest becomes three cryptographic lanes — BLAKE3, SHA-512, and SHAKE256-512 (explicit 64-byte output per `hashlib.shake_256(...).hexdigest(64)`) — under `IP-EVIDENCE/manifests/`, covering the identical 8-file set per the owner's cross-project decision; SHA-256 is demoted to an optional compatibility digest. All three lanes verify clean with their native tools and with independent recomputation, and the structure mirrors the three-digest release sidecars the README already ships.
- **The z pick lands as the final master logo** _(night-z-final)_: `assets/z.png` is rounded once at the master size (the 68 px recipe in `assets/tools.md`), overwrites the 1254x1254 master plate, regenerates the seven square PWA derivatives and the maskable tile (its background now samples `p{127,2}`, just outside the corner cut), and the BLAKE3 signature surface refreshes in the same commit; the raw pick itself is removed so no residue lingers. Across both landings the eight client-shipped derivatives shed 238,441 bytes (14.01%) off the service-worker precache.
- **The SvelteKit 3 migration lands** _(night-stellar-dragon-2)_: the official `sv migrate sveltekit-3` codemod, the manual `$service-worker` → `$app/env` + `$app/manifest` + `$app/paths` migration, the service-worker tsconfig project split, and the cookie 2.0.2 floor; runtime proof PROVEN 19/19 against the kit 3 build, 882/882 tests.
- **esbuild becomes a direct devDependency** _(night-stellar-dragon-2c)_: the module service-worker bundling rides vite's worker esbuild transform, and the override floor alone installs nothing.
- **Dependencies ride their current minors** _(night-stellar-dragon-2b/2d, night-focus-2)_: kit 3.4.1 (its peers sit inside the floors the repo already rides), vite pinned below 8.4.0 with the transformWithOxc revisit condition recorded in the audit table, vitest 5.1.0 (the jest-dom setup entry moved to `/vitest` — one line — and the full gate stays green).

### Fixed

- **The pre-LTS honesty pass** _(night-focus-2)_: nine stale claims fixed across README, DORMANT.md, furthermore.md, the two consolidated audits, and SECURITY.md — the at-rest limitation line now names the night-cafe-10 unlock door (README carried the pre-cafe-9 "no production flow" wording), the runtime-proof claim count reads nineteen, the Argon2id surfaces carry the device-tier ladder, DORMANT.md names SvelteKit 3, the engineering audit gains the Node 26 and lane-retirement sync notes (its §4.1/§4.2 tables predate the 2026-11-15 bump and the 2026-11-22 retirements), the security audit's queue marks the img-src tightening, the stale WASM comment, and the kit 3 advisory fix DONE, and the changelog-range line points at v80.6.2. Receipts: docs/audit-night-focus-2.md.

## [80.7.0-dragon.1]

### Changed

- **release v80.7.0-dragon.1 learning, into the darkness** _(257ba4e)_
- **Internal research: release notes go default, the custom generator retires (night-simple-1)** _(af0cbdf)_

### Fixed

- **Internal research: headers gate compliance for the honor note** _(56cfc91)_
- **Internal research: release static build survives the kit 3 layout** _(73978f2)_

## [80.6.2]

### Changed

- **release v80.6.2 learning, into the darkness** _(00a34f6)_
- **the release line lands itself: a post-commit hook heals the fresh section** _(268933f)_
- **land the final z plate as the master logo, regen the rounded derivatives** _(5ba07ad)_
- **** _(gpg: Signature made Sat 28 Nov 2026 02:01:45 PM WIB)_
- **** _(gpg: using EDDSA key 2B52187D2AB618A7591D45C9C7F8B07418899C4E)_
- **** _(gpg: aka "Rezky Cahya Sahputra (cosmic dragon) <130107241+oxyzenQ@users.noreply.github.com>" [ultimate])_
- **add candidate final logo** _(1735ff5)_
- **** _(gpg: Signature made Sat 28 Nov 2026 01:35:33 PM WIB)_
- **** _(gpg: using EDDSA key 2B52187D2AB618A7591D45C9C7F8B07418899C4E)_
- **** _(gpg: aka "Rezky Cahya Sahputra (cosmic dragon) <130107241+oxyzenQ@users.noreply.github.com>" [ultimate])_

### Chore

- **maintenance deps weekly** _(0b49a41)_

## [80.6.2-dragon.1]

### Changed

- **release v80.6.2-dragon.1 learning, into the darkness** _(6cc45b2)_
- **Internal research: the audit estate consolidates 8 records into 3 and the hadal benchmark lands corrected** _(d315db6)_
- **Internal research: every floating window holds the page still and the jelly reads calm** _(6b45fc7)_
- **Internal research: the release line backfills itself, killing the one-release-late gap** _(0a179a7)_
- **Internal research: the night-cafe-mclaren-2 depth master audit (night-cafe-mclaren-2)** _(4d70fcb)_
- **Internal research: sync the stale references the audit pass found (night-cafe-mclaren-2)** _(e4c847b)_
- **Internal research: fix the maintenance commit title law (night-learning-into-darkness-1)** _(97d1b5c)_
- **Internal research: AXP1-ZnQ protocol front door and reference sync (night-learning-into-darkness-1)** _(d5fb92d)_
- **Internal research: AXP1-ZnQ address refresh joins the Sunday maintenance (night-learning-into-darkness-1)** _(c974c9e)_
- **Internal research: AXP1-ZnQ resolver wired into the apt lanes (night-learning-into-darkness-1)** _(4de292f)_
- **Internal research: AXP1-ZnQ repos-for-ci catalog seed (night-learning-into-darkness-1)** _(364d909)_
- **Internal research: AXP1-ZnQ probe, resolver and refresher core (night-learning-into-darkness-1)** _(124dbbf)_

### Chore

- **maintenance address catalog weekly** _(014ed32)_

## [80.6.1]

### Changed

- **release v80.6.1 silent, no hype** _(525d07c)_
- **Internal research: the family Cargo.toml follows the main version** _(d4891a3)_
- **Internal research: the repo link meets the touch-target floor** _(1d47bb5)_
- **Internal research: the language rows meet the touch-target floor** _(3a7a708)_
- **Internal research: the jelly gives low-tier devices a smaller give** _(1cdcf84)_
- **Internal research: the update handover freezes the session and spares the fresh precache** _(1944a39)_
- **Internal research: the ledger backfills the fresh release commit** _(ba942cf)_
- **Internal research: night-cafe-10 sync the docs to the shipped passes** _(f9d4d48)_
- **Internal research: night-cafe-10 open the cold-load unlock door** _(8fb24f5)_
- **Internal research: night-cafe-10 quiet the jelly lint debts** _(2fe6412)_
- **Internal research: night-cafe-10 add the jelly scroll to the section limits** _(6fb0d4a)_
- **Internal research: night-cafe-10 wipe every cache bucket on the update tap** _(40e890a)_
- **Internal research: night-cafe-10 skin the changelog panel like a spaceship monitor** _(cb62823)_
- **Internal research: night-cafe-10 center the release-changes button on mobile** _(4c1ba6f)_
- **Internal research: drop the unused isEncrypted import (CodeQL alert #46)** _(3b37b41)_
- **Internal research: night-cafe-9 keep the loc ratchet and the proof harness clean** _(068cf65)_
- **Internal research: night-cafe-9 sync the docs with the plaintext-ledger import law** _(7af2d5e)_
- **Internal research: night-cafe-9 retarget the runtime proofs to the plaintext-ledger law** _(b657606)_
- **Internal research: night-cafe-9 decrypt and import never register the at-rest session** _(3adca9f)_

### Chore

- **maintenance deps weekly** _(6936e93)_

## [80.6.0]

### Changed

- **release v80.6.0 silent, no hype** _(ef04cb7)_
- **Internal research: the results page waits for the commit it displays** _(24cad7c)_
- **Internal research: the CSV export answers instead of dying silently** _(f839f2a)_
- **Internal research: record the night-cafe-8 pass in the ledger (night-cafe-8)** _(bd130d9)_
- **Internal research: the float caps its own shell arithmetic** _(93111c3)_
- **Internal research: the ledger backfills the tagged commits it lost** _(6f99918)_
- **Internal research: the release splice reads the git history first** _(2eca19b)_
- **Internal research: the floating window frame stays while the history scrolls** _(4202ff1)_
- **Internal research: the floating window scrolls the full honest history** _(4eaeb3c)_
- **Internal research: the ledger reader walks the whole release history** _(6e3a1d6)_
- **Internal research: the ritual boundary hardens its paste shapes** _(d4550e6)_
- **Internal research: the changelog boundary drops the gpg ritual bullets (CI #719)** _(4a9e841)_
- **Internal research: the bump normalizes its own ledger output (CI #719)** _(969df04)_
- **Internal research: the fast commit gate learns the format law (CI #719)** _(97751ae)_
- **Internal research: normalize signed-commit whitespace in the release ledger (CI #719)** _(8f1b8ae)_

### Chore

- **maintenance deps weekly** _(2e77b81)_

## [80.5.5]

### Changed

- **** _(gpg: Signature made Thu 26 Nov 2026 08:12:04 PM WIB)_
- **** _(gpg: using EDDSA key 2B52187D2AB618A7591D45C9C7F8B07418899C4E)_
- **** _(gpg: Good signature from "rezky_nightky (oxyzenQ) <oxyzenQ@proton.me>" [ultimate])_
- **** _(gpg: aka "Rezky Cahya Sahputra (cosmic dragon) <130107241+oxyzenQ@users.noreply.github.com>" [ultimate])_
- **release v80.5.5 silent, no hype** _(68e0434)_
- **Internal research: record the night-cafe-7 pass in the ledger (night-cafe-7)** _(1cacf74)_
- **Internal research: narrow transition scope on interactive surfaces (night-cafe-7)** _(4f28df7)_
- **Internal research: remove the dead CSS selectors (night-cafe-7)** _(ee554e3)_
- **Internal research: repair the invalid --btn-bg gradient stop (night-cafe-7)** _(6a2081a)_
- **Internal research: base layer comment hygiene (night-cafe-7)** _(bc0dc9b)_
- **engrave the ux** _(e696f63)_
- **Internal research: the About floating changelog window for the shipped release** _(2d6e519)_
- **Internal research: freeze the architecture depth audit record (night-arc-gems-1)** _(1caf7af)_
- **Internal research: make warning = failed the build law and prove the lanes clean** _(1382a79)_
- **Internal research: give the actions-pin gate the zelynic repair lane and verdict** _(b7ffc1a)_
- **Internal research: sync the stale gate and ledger claims in README and DORMANT** _(af99367)_
- **Internal research: align every license reference with the dual AGPL-3.0-only OR Commercial grant** _(dab464b)_

## [80.5.4]

### Changed

- **release v80.5.4 silent, no hype** _(52e0b62)_
- **Internal research: night-depth-cleanup-1B-1 - the runtime-claim registry re-truthed** _(978adb1)_
- **Internal research: the interleaving census verdict and the proof-tier LTS boundary** _(d11ddc5)_
- **Internal research: night-netrunner-Z2 - the docs sync for the proof tier** _(3cbac67)_
- **Internal research: night-netrunner-Z2 - the proof lane and the census guard** _(0a53b02)_
- **Internal research: night-netrunner-Z2 - the for-all proof tier over the named laws** _(39087df)_

### Chore

- **maintenance deps weekly** _(4994235)_

## [80.5.3]

### Changed

- **release v80.5.3 focus** _(7d6c0f5)_
- **normalize CHANGELOG.md whitespace to satisfy format:check (CI #695)** _(4529329)_

## [80.5.2]

### Changed

- **Internal research: read the zip manifest gate from raw entry names, not columns** _(ec4b3d7)_
- **Internal research: read the release key from the repository secret with a variable fallback** _(1cde012)_
- **** _(gpg: Signature made Mon 23 Nov 2026 08:46:59 PM WIB)_
- **** _(gpg: using EDDSA key 2B52187D2AB618A7591D45C9C7F8B07418899C4E)_
- **** _(gpg: Good signature from "rezky_nightky (oxyzenQ) <oxyzenQ@proton.me>" [ultimate])_
- **** _(gpg: aka "Rezky Cahya Sahputra (cosmic dragon) <130107241+oxyzenQ@users.noreply.github.com>" [ultimate])_
- **release v80.5.2 focus** _(f4bb746)_
- **Internal research: bump the attestation action pin to the current release** _(7d636a9)_
- **Internal research: document the D3 publisher layer, the artifact gate, and the signed release channel** _(6eb9c2c)_
- **Internal research: bind the release channel to a signed tag and OIDC attestations** _(5abdbd1)_
- **Internal research: fix the lint failures the CI lane caught** _(ca9b107)_
- **Internal research: gate the built bundle with an artifact-level provenance check** _(9c28752)_
- **Internal research: bind the depth matrix to the publisher with an Ed25519 D3 layer** _(87af298)_
- **Internal research: add D3 signing and a reference verifier to the provenance generator** _(6325e2f)_
- **Internal research: keep the owner identity out of the client bundle** _(5e33324)_
- **Internal research: sync release docs with the self-verifying zip and three-digest contract** _(251a500)_
- **Internal research: add BLAKE3 and SHAKE256 release checksum sidecars** _(76a659a)_
- **Internal research: ship a self-verifying source zip in the release pipeline** _(9a1ad28)_

## [80.5.2-night.1]

### Changed

- **release v80.5.2-night.1 test ci release** _(f42ee26)_
- **Internal research: bump the attestation action pin to the current release** _(7d636a9)_
- **Internal research: document the D3 publisher layer, the artifact gate, and the signed release channel** _(6eb9c2c)_
- **Internal research: bind the release channel to a signed tag and OIDC attestations** _(5abdbd1)_
- **Internal research: fix the lint failures the CI lane caught** _(ca9b107)_
- **Internal research: gate the built bundle with an artifact-level provenance check** _(9c28752)_
- **Internal research: bind the depth matrix to the publisher with an Ed25519 D3 layer** _(87af298)_
- **Internal research: add D3 signing and a reference verifier to the provenance generator** _(6325e2f)_
- **Internal research: keep the owner identity out of the client bundle** _(5e33324)_
- **Internal research: sync release docs with the self-verifying zip and three-digest contract** _(251a500)_
- **Internal research: add BLAKE3 and SHAKE256 release checksum sidecars** _(76a659a)_
- **Internal research: ship a self-verifying source zip in the release pipeline** _(9a1ad28)_

## [80.5.1]

### Added

- **release v80.5.1 focus** _(1b51a2d)_
- **The AXP1-ZnQ supply-chain defense verdict engine (night-solid-defense-1).** The raw audit gates answer "is something dangerous in the tree?"; AXP1-ZnQ answers the question the owner actually wakes up for: "can the robot fix it, or is this mine to decide?" `scripts/gates/axp1-znq.ts` replays the exact remediation the maintenance lane runs (a maximal `bun update --lockfile-only` inside an isolated scratch tree), re-audits the refreshed scratch lock against the same advisory DB, and classifies every dangerous advisory by remediability: cleared by the replay = UPDATE-SOON (exit 0 with loud warnings - one compatible refresh away), surviving the replay = CALL-OWNER (exit 1 - no fixed release inside the pinned ranges, an override bump or major upgrade is an owner decision), absent before the replay but present after = CALL-OWNER (the arrayref regression class: the compatible refresh itself pulled a vulnerable release), stale allowlist entry or unknown severity = the same fail-closed law `audit-deps.ts` enforces. Verdicts land in the console, GitHub annotations, and the run summary. The engine proves its contract on fixtures with a frozen clock (`bun run audit:axp1-znq --selftest`, nine scenarios, no network) before the network gets a vote, and the lane (`.github/workflows/axp1-znq.yml`) chains off the weekly maintenance completion plus manual dispatch.

### Changed

- **The server-side actions self-heal lane is retired (the zelynic-aligned final form).** `.github/workflows/self-heal-actions.yml` (Sunday 03:00 UTC + manual dispatch, `PAT_WORKFLOW` push credential) is deleted whole: a standing Workflows-write PAT is exactly the secret the estate refuses to carry, and its expiry turned the Sunday lane into a standing red (run #52 - the preflight PAT probe proved HTTP 401 against the stored token). The one automatic seat moves where the estate already works: the pre-commit gate's `check-actions-pins.sh` advisory verdict re-reads pin freshness on every commit - silent when current (the skip), a named heal command when a pin is behind - and `scripts/ci/actions-version-sweep.sh --apply` performs the heal on demand; the healed pins commit like any other change and the push rides the committer's own credentials. No standing secret, no schedule, no server-side push. Docs synced (README, DORMANT, INNOVATIONS, furthermore, Maintenance Policy).

- **The runtime-probe lane is retired, and with it the last standing push credential.** `.github/workflows/runtime-probe.yml` (Sunday 03:00 UTC + manual dispatch) probed future Node majors and pushed the prepared bump with `PAT_WORKFLOW` - the estate's last consumer of that secret. Deleted whole, it takes the credential dependency with it: every remaining automation rides `GITHUB_TOKEN` or the committer's own credentials, and proactive future-Node-major watching is the accepted price of carrying no standing secret. Runtime-behavior coverage language in the README now points at the runtime proof harness (`scripts/proof/`, sixteen fail-closed claims in a pinned browser).

## [80.5.0]

### Added

- **The DNA helix loading face (night-ux-orion-2).** A silent large-data load (the Argon2id encrypt/decrypt behind an export, the staged restore of ten thousand records) is indistinguishable from a hang, so the app gains its one loading face: the reference estate's counter-phase braille strand table, byte for byte (`src/lib/utils/dna-helix.ts`) - two strands running the same ten-frame sweep in opposite directions, the request out and the answer back, written out as literals so the table is the pin. The pure core also carries the lazy slot clock (an operation inside the 100 ms threshold never draws, so fast paths never flash the indicator) and the wrapped frame lookup. The face (`DnaHelix.svelte`) stays thin glue on purpose: one 25 ms poll slice, one dirty text node, the rendered frame a pure function of elapsed time so a late poll repeats a frame instead of skipping one. The functional-indicator law (loading indicators always animate, even under prefers-reduced-motion - iOS enables that setting by default) holds by construction: the face is slot-driven text, not CSS animation, so no reduced-motion rule can freeze it. Zero new dependencies. The batteries pin the table's construction law (ten frames, two cells each, the strands never collide, width stable), the clock's threshold boundaries, the deterministic repeat-never-skip walk, the wrap after the tenth frame, the broken-clock silence, the face against a controlled clock (first frame exactly at the threshold, the leak-free teardown), and both real lanes' surfaces against real timers (a closed overlay mounts nothing, an open one shows only legal frames from the table, one node per seat).

### Changed

- **Every large-data load claims the helix seat (night-ux-orion-2, the one-loading-face law).** The staging overlay drops its static gear icon for the helix face (a frozen-looking frame is the exact hang the lane exists to prevent), the crypto modal's loading lane drops the retired indeterminate progress bar for the same face, and the form's duplicated overlay markup collapses onto the shared `StagingSpinner` component, so all the loading sites narrate through one component with one dirty node. `src/styles/animation.css` sheds the rules the retirement orphans (the `bmi-progress` bar family and the staging gear) and its spin-keyframe comment now names what actually still spins. No public API changed: `StagingSpinner` keeps its `show`/`label` props, and the page, About, and form call sites keep their shape.

## [80.3.0]

### Changed

- **The living-docs master cleaning (night-depth-cleanup-2).** A full sweep of every living doc (archive audits and the changelog ledger excluded) verified each factual claim against its source of truth and fixed the sixteen stale ones: the tightened KDF read-side caps now read 256 MiB / t 8 / p 4 everywhere outside the deliberate historical note (INNOVATIONS §31 and furthermore had both drifted to the old 1 GiB / t 64 ceiling), the runtime-proof claim set reads sixteen (P1–P16, seal custody included) instead of the pre-Z8 eight/15-of-15, SECURITY.md names the wasm engine as the primary derivation seat with noble as the fallback instead of "no WASM", the check-all/verify gate descriptions match `scripts/build.sh` exactly (nine audits, no false step-for-step claim), Node's engines range reads 22–26, the Vercel runtime reads nodejs26.x, the PWA smoke-test section names are the real ones (Welcome…Info), the logo derivative list carries all eight sizes, and the CSS cascade list carries all eighteen files. The six substantial cross-doc duplications were measured: the drifted KDF block collapsed to a pointer into INNOVATIONS §31; the other five survive as distinct-purpose summaries (tables, constructions, argumentation) and are recorded as intentional. Zero commented-out code and zero placeholder residue found in source and living docs — both verified at peak, nothing to clean.

## [80.3.0-night.1]

### Added

- **The never-be charter (the identity contract).** README and `docs/INNOVATIONS.md` now carry the negative boundaries the product will never cross — daemon, sound, game, account, server, data collection, medical device, cloud inference, app-store binary, ads, unverifiable dependency — each denial grounded in an invariant the codebase already enforces, from the zero-knowledge chain to the night-supply-1 policy. The charter bounds the innovation ledger itself: a proposal that crosses a line is not a feature request, it is a different product, and changing the charter is the heaviest decision this repository admits.

- **The Burn Bounds (night-depth-hardening-5).** Two attacker-controlled inputs could degrade the app forever without failing once. The envelope KDF read-side caps tighten 1 GiB / t 64 / p 8 → 256 MiB / t 8 / p 4 (the app's highest written rung is 64 MiB / t 3 / p 1, so the caps keep a 4x headroom while bounding a hostile derivation to seconds instead of an OOM burn), and the import record cap `MAX_IMPORT_RECORDS = 10,000` refuses before any integrity work (the ledger's save floor is O(N) sync hashes; one uncapped hostile file was a durable per-save tax). Both battery-pinned (`kdf-ladder.test.ts` caps assertion, the new `history-io-caps.test.ts`), both mapped through `importErrorKey` and the four locales. The same pass verified the deterministic surfaces at peak — pure IEEE arithmetic in the metrics core, no iteration-order dependence in the Rust engine, the wasm artifact pinned by toolchain + lockfile + digest — and the full audit rides as `docs/AUDIT-DEPTH-2026-11.md`.

- **The depth audit (night-zen-lts-Z, the five-area perstage pass).** `docs/AUDIT-DEPTH-2026-11.md` records the whole round with skip-and-justify for every peak domain: the sharpest-skill surfaces read by hand (`bmi-calculator.ts`, `ledger-chain.ts`, `lib.rs` in full), three breadth sweeps (infra, hygiene, security boundary), verified non-findings (prototype pollution unreachable, IV hygiene, origin gates, supply-chain posture), and the owner decision queue (the observation-only audit posture, the degraded-encryption indicator, the SvelteKit 3.x upgrade, the first scheduled firing to watch).

- **The structural supply-chain policy (night-supply-1, the arrayref incident class).** A compromised maintainer account republished a popular crate to depend on a build-script payload crate, and the malicious versions rode semver-compatible resolutions for 86–107 minutes. The fences now in place: the engine's direct dependency is exact-pinned (`=0.6.0`, a republished semver-compatible version can never resolve into the build), `engine/argon2id/deny.toml` denies git sources, unknown registries, duplicate versions, wildcards, and yanked crates, `cargo deny check bans sources` blocks every push and every swept lane behind a digest-pinned scanner (`scripts/ci/install-cargo-deny.sh` — the tarball SHA-256 is a committed constant verified on every run, double-checked against upstream at pin time), the wasm artifact carries a 45,000-byte ceiling so injected code cannot drift past the refresh flow silently, and the JavaScript surface sits under `scripts/gates/check-supply-chain.ts` (registry-only ranges, empty lifecycle-script trust, no unpinned runtime fetches, well-formed recorded checksums, policy-erosion refusal) — which caught and closed the one real unpinned-fetch hole the tree had on its first run. Cargo still never executes in a job that holds write permission.

- **The Rust engine maintenance lane (night-frontier-Z6, the zelynic Dragon Guard port).** The one Rust seat in the tree (`engine/argon2id`) now rides the maintenance discipline its sibling project zelynic runs for its whole Rust estate: a weekly Cargo sweep with a dependency-only diff and a staged bot commit (`scripts/ci/sweep-rust-workspaces.sh`), formatting and strict clippy on every push beside the wasm provenance digest, the wasm artifact parity gate that fails a sweep it cannot prove (the embedded artifact's one writer stays the deliberate `wasm-provenance.sh --refresh` flow), weekly cargo-audit over the engine lockfile (pinned scanner, `--deny warnings`, observation-only), and a three-surface version-sync gate (`scripts/gates/check-rust-version-sync.sh`, gate-keepers section 13) tying `rust-toolchain.toml`, the Cargo.toml MSRV, and the maintenance workflow to one toolchain version. The engine stays primary: the worker tries the wasm engine first and falls back to byte-identical JS only on failure — pinned by the existing worker battery, untouched by this lane.

- **The Single-Writer Law (night-frontier-Z5).** Every serialization primitive the ledger had was per-realm — two tabs of the same app raced the same origin storage, and a stale cross-tab read-modify-write could silently drop a foreign record and freeze the continuity witness as a false accusation. Every legit ledger write (save, import commit, restore, clear) now holds the origin-wide Web Lock (`bmi-ledger-write`) as one critical section: freshness refresh, validated read, merge, mirror write, and the witness reseat/seal drain. `storage-coherence.ts` closes the stale-cache door: foreign-tab storage events drop health-key cache entries, and every locked section refreshes from the mirror first — sealed mirrors re-open into an unlocked realm's cache, locked realms keep locked-read semantics. Clear also drops the same-realm cache entry, fixing a pre-Z5 false-freeze after clear-then-save. The tamper freeze rule stays untouched (the lock is advisory; out-of-band writers still freeze), engines without the Web Locks API degrade to per-realm serialization reported honestly, and the save's signature return stays synchronous so the caller's dedupe contract is unchanged.

- **Bounded shell re-verification window (night-frontier-Z10).** The precache integrity gate verified only on the update path, so a poisoned entry could serve until the next update — potentially weeks. One precache entry is now re-digested per navigation event, round-robin, with the activate sweep's delete/heal semantics verbatim (`verifyNextIntegrityEntry`): the whole precache is re-verified every N navigations (N = manifest size), amortized to one match plus one SHA-256 per navigation — the per-fetch digest law stays intact. The required second half is the reseat law carried into the shell: the navigation shells the worker itself caches re-seat their manifest digests at the moment of the write (`noteShellWrite`), so a legit write can never false-heal on a later sweep and a runtime note never arms a pre-Z7 cache. The PWA offline-shell gate audits the SW wiring statically (the SW cannot run in vitest); the battery pins the cycle, the bounded poison detection, the healed digest, and the honest degrades.

- **Unlocked-rotation continuity (night-frontier-Z9).** A passphrase rotation in an already-unlocked session re-seals the ledger instead of tombstoning it: `ledger-rotation.ts` holds one ledger-lock section that verifies the current ledger under the OLD witness key (`witnessRotationVerdict` — the reseat law verbatim, mode-aware, the Z7 vault veto included), captures the plaintext of every health key the unlocked refresh already opened, swaps the seats, re-seals the values under the NEW seat, and re-anchors the witness under the NEW key. The old route's two costs are gone: the blind window between the rotation and the next legit save (the one moment tampering could happen unobserved) and the rotation lockout (old sealed values permanent-opaque under the new key). A frozen verdict never re-anchors — the freeze rule is untouched, the witness stays as evidence — while the values still re-seal, because persistence is not blessing; the audit reads that state witness-opaque, never violated. A rotation while locked keeps the honest tombstone route byte-identical.

- **Typed tombstones (night-frontier-Z9).** A seal failure and a deliberate wipe both wrote the empty string, so the honest edge Z7 named (a seal-failure tombstone plus an in-place edit) read identically to a removed witness. A seal failure now writes the typed marker (`{"t":"seal-failed"}`) while a deliberate tombstone stays the empty string; the continuity audit carries `sealDegraded` next to `unanchored`, and the vault-veto warning names which state it sees. Fail-closed by construction: the marker is no witness to any consumer, pre-Z9 data keeps the exact behavior, compat is free, and the marker never blocks recovery.

- **The engine-custodied session seal (night-frontier-Z8).** The last "documented physics, not solved" line of the custody arc moves: the at-rest session seal key installs into an AES-256-GCM keystore slot inside the wasm engine (`engine_seal_put` / `engine_seal_seal` / `engine_seal_open`, the RustCrypto `aes-gcm` stack exact-pinned at `=0.10.3`, no_std, no allocator, no RNG), every seal and open runs in-engine in the standard GCM construction (the WebCrypto layout — ciphertext plus the 16-byte tag — so the `bmi-at-rest-v1` envelope is byte-identical no matter which side sealed it), the seat kinds refuse cross-use both ways (the witness key can never be an AES key and the seal key can never sign), the plaintext region is zeroized on seal, the output region is zeroized on an auth-failure refusal, and the lock wipe is the engine's volatile zeroization with the self-reported all-zero proof. The raw session material is consumed exactly once on every path (engine stage zeroized, `importAesKey` wipes the WebCrypto fallback). Proven: the NIST GCM test case 13 vector through the real ABI, a WebCrypto parity matrix across a generation boundary, bidirectional envelope interop, failure parity on flipped bits, the provable wipe, the full-keystore honest degrade, and the live P16 runtime claim (one engine-band wasm instantiation plus the v1 envelope law with an independently recomputed checksum). The artifact grew 48.983 KB to 67.447 KB and the provenance ceiling moved 50000 to 72000 as a deliberate, reviewable edit (the profile keeps opt-level 3 so the benched Argon2id speedup is not traded for size). ABI version 2; no envelope change, no UI change, no new flags.

- **Cross-tab ledger incoherence (the Z5 race).** Two tabs saving concurrently could lose a record and leave the witness frozen as a false `violated` accusation — with no tampering anywhere. The two-realm battery proves the union survives, the witness blesses every legit write, and the freeze still fires for out-of-band writers.

### Fixed

- **The guardian lanes and the dragon hunt (night-zen-lts-Z1).** The two 15-minute CI jobs obey the repo's own ten-minute law again (measured ~2 minutes, so the ceiling holds with margin), security-audit's Rust toolchain pins 1.100.0 instead of the floating `@stable` its own comment forbids, and build.sh interpolates the bun pin from `package.json` instead of a hardcoded string that drifts. The dragon hunt landed: one `bytesToHex` leaf replaces seven hand-rolled copies, the duplicated import pre-guard merges into `importPlaintextOrFail` (a corrupted encrypted payload now answers `corrupted_file` on the validate path too), one locale-safe `formatShareTimestamp` serves the text share and the card forge, and the dead code is gone — 3 test-only hooks with zero callers, 5 unneeded exports, 1 stale eslint-disable, and 28 dead translation keys × 4 locales (verified zero-reference, no dynamic key construction). Every ratchet moved DOWN: history-io.ts 760→751, ja.ts 676→640, zh.ts 631→601.

- **The CodeQL alert sweep on main (nine open alerts, eight closed, one root-caused).** The vault flush worker took messages unverified while its two siblings (the service worker and the KDF worker) gate by origin — it now drops any message whose origin disagrees with the worker's own origin, unread, before the snapshot string is touched. Seven unused test imports and locals across six batteries are deleted (dead code, verified by a whole-suite reference scan, not by eye). The last finding — the storage-event dispatch helper — survives a two-round investigation: an inline suppression comment shipped first and empirically did not close the alert, so the construct was reproduced against the exact 2.27.4 bundle with a minimal repro, which showed the analyzer resolves the modern `new StorageEvent(type, initDict)` to a parameterless ambient constructor (MessageEvent resolves fine; StorageEvent does not) and does not honor the suppression query. The helper now builds the event through the spec's own legacy construction route (`document.createEvent('StorageEvent')` + `initStorageEvent`), analyzer-clean in the repro, jsdom-parity-proven listener-identical to the constructor route, and pinned by this battery end-to-end — the query stays active for the whole tree, nothing is excluded or dismissed.

- **The keystore refusal collision (night-frontier-Z8).** A keystore refusal returned the `ERR_KEYSLOT` error code as the put's return value, and `4` collides with a valid gen-0 handle shape (slot 3, generation 0) — a caller reading the value as an opaque handle could receive a seat that can never work. Both `engine_keystore_put` and the new `engine_seal_put` now honor the documented contract — 0 on every refusal, mirroring `engine_alloc` — and a full keystore degrades honestly to the byte-identical WebCrypto fallback seat instead. The engine battery caught it; an engine-level regression test pins the contract.

## [80.2.0]

### Added

- **The OPFS flush() vault tier (B1, night-frontier-Z4).** `durability: 'strict'` is a hint; `FileSystemSyncAccessHandle.flush()` is the fsync-shaped primitive. The latest rolling backup snapshot now mirrors into the origin's private file system (`vault-backup.json`) through a worker — truncate, write, flush, close, single-flight, fire-and-forget — as the second durable home behind the IndexedDB rotation. When the rotation is empty or unreadable, the restore path falls back to the flushed copy, allowlist still enforced. The storage-inventory law moved in the same commit: the P3 runtime claim now enumerates the OPFS root beside the localStorage keys and the IndexedDB stores.

- **The Device-Tier Argon2id Ladder (B2, night-frontier-Z4).** The derivation rung adapts to the device through the existing capability engine — high 64 MiB / t3, medium 32 MiB / t3, low 19 MiB / t2 — with the OWASP Argon2id floor clamped under every rung and read-side caps refusing absurd parameters fail-closed. The finding that makes tier variance safe: the envelope's `kdfParams` was always recorded but never used — decrypt now honors the envelope's recorded rung (a vault sealed on a low-end phone opens on a desktop and vice versa), and the at-rest session anchors on the stored verifier's rung so a tier change between sessions never re-derives a different key from the sealed ledger. Pre-ladder envelopes decrypt with the fixed legacy defaults they were written with.

### Security

- Runtime proof harness extended from 13 to 15 fail-closed claims: the OPFS vault tier (the flushed file byte-equivalent to the latest IndexedDB snapshot) and the KDF ladder (the production envelope's rung at or above the OWASP floor, pinned to a real ladder value). Two consecutive local runs PROVEN 15/15 on the production build in the pinned browser.

## [80.1.0]

### Added

- **The Ledger Continuity Chain (S1, night-frontier-Z3).** A SHA-256 hash chain over the validated records, with the chain head sealed in the IndexedDB meta store as the continuity witness. AES-GCM protects per-value and the HMAC signature protects per-file; the chain now protects the sequence - truncation, replay, foreign insertion, and content edits of the device history are detectable, and a save that observes a pre-state which does not match the witness freezes the witness instead of silently re-anchoring tampered content. The export envelope moves to v4: the chain head rides the user's own encrypted backup, so a backup taken earlier witnesses later tampering (zero cloud witness). The legacy v0-v3 ladder stays importable; backups carry the witness so a restore never falsely accuses.

### Fixed

- **The at-rest session start moment (A1, night-frontier-Z3).** `enableEncryption()` had no caller in any UI flow, so the verifier never existed and innovation 25's seal never activated live - real code, real tests, dead wire. The first passphrase-proven import (a successful decrypt of the user's own valid ledger file) now establishes the verifier on a device without one; a device with a verifier keeps the innovation-25 guarantee unchanged.
- **The unlock import raced the purge guard.** The fire-and-forget at-rest registration lost the race against the import's ledger write on a locked device, so the write was refused and the unlock modal deadlocked on save_failed. The import path now awaits the verifier-anchored unlock (a 30 s bounded budget) before its write.
- **The production CSP denied WebAssembly.** `script-src` carried no `wasm-unsafe-eval` token, so the KDF worker's Rust engine (night-enhance-1) was refused by its own fail-closed digest gate and every derivation fell back to the slower pure-JS engine. Both CSP variants now carry the narrow token; the wasm engine is live in production.

### Security

- Runtime proof harness extended from 8 to 13 fail-closed claims: the at-rest seal live (P7), the purge guard (P8), locked-read semantics with the unlock restoring readability (P9), the continuity witness riding real saves (P10), and the witness freeze on a device tamper (P11). Two consecutive local runs PROVEN 13/13 on the production build in the pinned browser.

## [80.0.7]

### Fixed

- **New picomatch ReDoS advisory accepted per the audit policy.** The
  dependency audit gate went red on GHSA-fc5q-39xc-vjpf (high, ReDoS
  through single-branch repeated extglobs, vulnerable through 4.0.7):
  no fixed picomatch 4.x release exists yet - the latest published
  4.0.7 is still inside the range - and both dependents
  (`@rollup/pluginutils`, `@vercel/nft`) pin `^4.0.2`, so the advisory
  is accepted in `scripts/audit-allowlist.json` with the
  build-time-only scope as the reason (vite/rollup plugin matching and
  the Vercel adapter's file tracing, never shipped to the runtime
  bundle) and the 2027-05-01 expiry, to be replaced by an override bump
  the moment a fixed release lands.

## [80.0.6]

### Changed

- **Node 26 is the shipped runtime end to end.** CI (`NODE_VERSION: 26`),
  the CodeQL and security-audit lanes, and the Vercel deployment
  (`VERCEL_NODE_RUNTIME: nodejs26.x`) all moved off Node 24 in this
  release window, so every lane builds and tests on the runtime the app
  actually ships on. _(1fef790)_

- **The engines range and every runtime surface agree on Node 26
  (night-zen-lts-a).** The runtime upgrade landed on Nov 15 while four
  surfaces still declared the old `>=22 <25` range, so the repo
  contradicted itself about its own runtime: `package.json` engines now
  reads `>=22 <27`, the build.sh doctor range check and both verdict
  messages accept 22-26 (a Node 26 host - the CI runtime itself - no
  longer fails its own environment diagnostics), the DORMANT.md wake-up
  capsule states the new range, and the furthermore.md build-environment
  bullet is rewritten from its stale Node 24 claim. _(e669bad)_

- **The runner fleet pins ubuntu-26.04 ahead of the label drift
  (night-zen-runner-1, night-zen-runner-2).** All 11 jobs across the
  nine workflows moved from `ubuntu-24.04` to `ubuntu-26.04` (GA since
  the 2026-09-17 changelog) while the `ubuntu-latest` label migrates
  from 24.04 between Oct 19 and Nov 19, 2026 - riding the new LTS by
  pin instead of inheriting label drift, with every push-triggered lane
  proven on the new image (full check-all, CodeQL, Docs, the wholesale
  gate-keepers suite). The wholesale gate caught a real tool-table lag
  in the process: even the latest actionlint release (1.7.12, Mar 2026)
  still enumerates ubuntu-24.04 as the newest Ubuntu label, so
  `.github/actionlint.yaml` registers `ubuntu-26.04` through the
  documented self-hosted-runner escape hatch - the exact remedy the
  [runner-label] finding suggests, harmless once a future actionlint
  knows the label natively. _(7b8fc98, 1f2ac8a)_

- **Every scheduled CI lane consolidated on the Sunday 10:00 WIB
  guardian anchor.** Dependency maintenance, the actions self-heal,
  CodeQL, and the runtime probe now fire at the shared Sunday 03:00 UTC
  (10:00 WIB) anchor; the security audit keeps its deliberate 30-minute
  offset (Sunday 10:30 WIB / 03:30 UTC) so it still audits the bun.lock
  refresh that maintenance commits minutes after the anchor, preserving
  the documented audit-after-refresh ordering instead of reintroducing
  the pre-refresh checkout race it was staggered against. The schedule
  references in DORMANT.md and the LTS audit doc follow. _(1392128)_

### Fixed

- **The storage-repair path survives blocked localStorage
  (night-zen-lts-b).** `validateAndRepairCache()` read the localStorage
  repair source with a bare `localStorage.getItem(key)`; in private
  modes where the API is blocked the call throws, the exception escaped
  past the per-key repair logic, and `initStorage()` aborted its
  post-population phase even though the IndexedDB cache was already
  live. The read is wrapped in the try/catch idiom the rest of the
  module uses: no repair source means no repair, never a lost
  initialization. _(85e3fc6)_

- **Backup restore is restricted to the storage key registry
  (night-zen-lts-c).** `restoreLatestBackup()` replayed every key in
  the IndexedDB snapshot into `storageSet`, so a same-origin compromise
  that reshaped the backups store could inject arbitrary keys into the
  storage layer through the restore path. The replay now filters
  against `Object.values(STORAGE_KEYS)`: only keys the app owns can be
  restored, unknown keys are skipped, and the validated read paths
  still gate the restored values themselves. _(fe5b6c2)_

- **Release tag names pass through env, never into shell source
  (night-zen-lts-d).** Tag names are attacker-influenced input - git
  refname rules allow quotes, dollars, semicolons, parentheses and
  backticks - and interpolating `steps.tag.outputs.TAG_NAME` into a
  `run:` script lets a crafted ref inject bash syntax ahead of the
  format validators. The validate, changelog and both archive steps now
  consume the tag through `env:` mappings (action-input usages such as
  `tag_name:` and `files:` stay as expressions, which are data, not
  shell); zero tag interpolations remain in `run:` sources. _(a69f21c)_

- **A functional test localStorage under Node 26.** The CI lane failed
  with 64 `Cannot read properties of undefined (reading 'clear')`
  errors from the `localStorage.clear()` calls in test hooks: Node 26
  GA ships a native webstorage binding with an undefined value until
  `--localstorage-file` is provided, and jsdom's install no longer
  applied the way it did on Node 24. The test setup now provisions a
  real per-worker localStorage file, and the full 523-test suite runs
  green on the Node 26 runner. _(f201b7c)_

- **Four SvelteKit advisories remediated per the audit policy.** The
  dependency audit gate went red against the pinned 2.70.2 lockfile:
  `@sveltejs/kit` moves to 2.70.4 (latest 2.x), clearing
  GHSA-mw6w-2fmv-pvw3 and GHSA-rqp5-r3wg-vg35, both fixed in 2.70.4;
  GHSA-3r8g-jcqq-3p5j (high) and GHSA-6cf5-gc4q-fm3x (moderate) are
  patched only in 3.1.1 and affect the experimental remote-functions
  surface this app does not enable, so both are accepted in
  `scripts/audit-allowlist.json` with those reasons and the 2027-05-01
  expiry the other SvelteKit major-upgrade entries carry. _(12aa7d6)_

- **Every stale asset-path and signature-scope reference synced to the
  authoritative state (night-depth-cleanup-1).** The signature-assets
  policy doc and the BLAKE3 manifest are the source of truth (scope:
  `assets/`, `static/assets/`, `static/images/` - 18 signed entries;
  master plate at `assets/bmi-original-logo-2026.png`), yet
  `check-signature-assets.sh` still scanned the nonexistent
  `docs/assets/` and `assets/tools.md` claimed the wallpaper set sits
  outside the signature scope while the manifest signs all four
  wallpaper images. Both ends now mirror the manifest, including the
  example b3sum command. _(e83081a)_

### Chore

- Weekly dependency lockfile refresh, validated before commit with a
  read-only token. _(234cd19)_

## [80.0.5]

### Removed

- **Dead direct `esbuild` dependency (night-total-hardening-1).** The
  runtime `dependencies` block declared `esbuild`, but nothing in the
  tree ever imports it: `vite.config.ts` passes the option
  `minify: 'esbuild'` — a Vite option key — and Vite carries its own
  transitive esbuild. The direct entry forced a production-grade
  install of a package that is never used and widened the advisory
  surface. The `overrides.esbuild` pin stays: it still locks the
  transitive copy Vite resolves. Every other declared dependency was
  verified in use (fonts via CSS `@import`, `jsdom` as the vitest
  environment, `autoprefixer` via the postcss pipeline,
  `prettier-plugin-svelte` via `.prettierrc`, and the CLI tools through
  package scripts).

### Fixed

- **Consistent Signature and Depth-matrix rows on the About page
  (night-cafe-1).** The two fingerprint info-row icons now match their
  sibling rows: compact fixed 20px sizing with `flex-shrink: 0` (the
  long Depth-matrix row could squeeze its icon below size), brand
  purple for both icons instead of the inherited muted gray, and the
  Depth-matrix row renders its compact body exactly once — the
  duplicated `Depth-matrix:` label is stripped, the layer list is
  shortened to `layers=d0,d1,d2`, and the row wraps safely on narrow
  viewports. The contractual `depthLine` in `signature.ts` is
  untouched: tests, the signature gate, and the `-V` surface keep the
  full canonical format.

- **Trackable value for the golden-ratio constant
  (night-codeql-conv-1).** CodeQL flagged js/implicit-operand-conversion
  on the provenance mixer three times, across three different
  spellings of the same two expressions (`& mask`, an
  explicit `BigInt(...)` wrap, then a `BigInt.asUintN(64, ...)` wrap).
  The real cause, found by running the exact CI query bundle locally:
  CodeQL's literal analysis parses literals as floats, cannot parse an
  n-suffixed hex literal such as `0x9e3779b97f4a7c15n`, and therefore
  reads the `SIG_GOLDEN` constant as `undefined` — every arithmetic or
  bitwise use of it then reports an implicit conversion
  ("undefined to number or string" / "undefined to number"). The
  constant is now initialized as `BigInt("0x9e3779b97f4a7c15")`, which
  the value model tracks; the runtime value is identical. The mixer
  itself returns to the generator's exact `(x) & SIG_MASK64` spelling,
  so the code mirrors `generate-provenance-words.py` line for line
  again. Proof: the CI-identical query (codeql-bundle-v2.27.4) now
  reports zero results on a database of the whole repo; the signature
  gate reports status=verified across all 7 recorded surfaces; the
  full suite passes (523 tests, 35 files). The two earlier attempts
  (`BigInt(...)` and `BigInt.asUintN(64, ...)` wraps) did not address
  the cause and are superseded by this fix.

## [80.0.4]

## [80.0.3]

## [80.0.2]

## [80.0.1]

## [80.0.0]

## [80.0.0-night.2]

## [80.0.0-night.1]

### Added

- **A GitHub repository row on the About page (about-repo-row).** The
  Open Source & Release card's info list gained a `Repository:` row
  directly under the Status row - the GitHub mark (a new inline
  `src/lib/ui/GitHubMark.svelte`, octicons-licensed path, because
  lucide ships no brand icons) links `github.com/oxyzenQ/bmi` in a new
  tab with `rel="noopener noreferrer"`. The link is styled into the
  info-row family (cosmic-purple mark, underlined white label,
  cosmic-purple hover, the global focus outline) and wraps as a unit
  under the 375 x 667 floor check with zero horizontal overflow. The
  two dead `about.status_stable` / `about.status_rc` keys left all
  four locales so the new `about.repo` key fits the ja/zh LOC
  ratchets, which moved down: ja 677 -> 675, zh 632 -> 630.

- **The name-case law with its strict gate, and the CI naming
  consistency pass (night-improve-8).**
  `scripts/gates/check-name-case.py` enforces the BRANDING name law over
  every tracked file and path - nothing excluded, untracked working-tree
  files included so a violation fails before the commit: "BMI Stellar" is
  the prose form, "bmi-stellar" the identifier family, the caps
  spellings and the scripts/ gate banners are the recorded exceptions,
  and the incorrect forms (BRANDING 2.2) are quotable only inside
  ~~strikethrough~~. The checker is self-clean by construction and was
  proven live: it flagged its own draft comment before the comment was
  fixed, and a planted wrong-case file fails with `file:line:token`.
  The gate-keepers lane gained the emoji sweep (frozen history keeps
  its emoji, the zelynic skip-set convention) and the name-case
  section. All nine workflows now carry the zelynic "Guard" naming
  without emoji (`Stellar Guard - CI`, `Stellar Guard - CodeQL`,
  `Stellar Guard - Gate-keepers`, ...), run unfiltered (the paths and
  the malformed `branches: ain, dev]` filter - a real defect where a
  flow-sequence opening had been eaten - are gone), pin
  `ubuntu-24.04`, and use the `${{ github.workflow }}-${{ github.ref }}`
  concurrency key. The five README demo alt texts moved into the prose
  family.

- **The wholesale gate-keepers lane, the commit gate, and the permission
  law (night-improve-5).** `scripts/gate-keepers.sh` is the zelynic-style
  wholesale non-code lane: ten numbered sections (hook self-install,
  bash -n, shellcheck, yamllint --strict, actionlint, codespell, the
  644/755 permission guard, the scripts LOC cap, the actions-pin shape
  in strict mode, the version surfaces), counters that name every skip,
  and one verdict. `.githooks/pre-commit` is a shim that execs
  `scripts/gates/check-commit-gate.sh` (the cheap fail-closed lane;
  self-installed by the gate and by `scripts/setup.sh`, the new
  three-phase bring-up). `.github/workflows/gate-keepers.yml` runs the
  lane in CI with pinned tools (yamllint 1.37.1, codespell 2.4.1,
  actionlint 1.7.7 verified by checksum). The lane's first live run
  caught real debt and forced the fixes: 31 pin comments re-spaced for
  yamllint, a 364-character release-note line split, two missing YAML
  document starts, and the repo-wide mode drift normalized - every
  tracked file was committed at 755 since the first commit; the tree is
  now 219 files at 644 and 10 shebang executables at 755, enforced by
  `scripts/gates/check-permissions.sh`. A docs index (`docs/README.md`)
  and the full infra audit (`docs/AUDIT-INFRA-2026-11.md`) map the
  zelynic discipline sync, including the honest N/A list.

- **The gatekeeper speaks: -V and doctor (night-improve-6).**
  `scripts/build.sh` gained `-V`/`--version` (one line, read live from
  `package.json` - the single source of truth, the way the zelynic build
  script reads Cargo.toml, so the banner can never drift from a bump) and
  a `doctor` subcommand with the zelynic-style tree output: Bun vs the
  `packageManager` pin, Node vs the engines range, git identity,
  pre-commit hook wiring, gate/workflow inventory, version-surface sync,
  and actions-pin health, each row `[OK]`/`[WARN]`/`[FAIL]`, exit 1 on
  any failed check.

- **Complete package metadata (night-improve-4).** `package.json` now
  carries the full discovery surface - `repository`, `bugs`, `homepage`,
  and `funding` (the Ko-fi lane the README badge already pointed at) -
  alongside the existing `description`, `keywords`, `author`, `license`,
  `engines`, and `packageManager`. The README tells the packaging story
  once: the package is private, the app ships as a Vercel-deployed web
  app, nothing is published to the npm registry.

- **Version-surface parity gate and the version-to changelog ability
  (night-improve-3).** `scripts/gates/check-version-sync.ts` enforces the
  version triangle - `package.json` is the source of truth, `DORMANT.md`'s
  capsule line and `README.md`'s new "Current release: `vX.Y`" line must
  carry the same version (surfaces are probed honestly: an existing but
  disagreeing surface fails, an absent surface is reported, never policed
  when absent). `scripts/dev/version-to.ts` gained the zelynic
  version-to.sh ledger ability: every bump splices a
  `## [X.Y.Z]` section directly under `## [Unreleased]`,
  with honest no-write probes for a missing anchor or an already-recorded
  version. The gate joins check-all, quick, audit, and the ci.yml
  workflow.

### Changed

- **The five README demo captures re-shot against the current build
  (demo-refresh-1).** Every `assets/demo-bmi-stellar-*.png` surface was
  regenerated in a headless browser against the production preview, so
  the README now shows the zelynic purple rebrand instead of the
  pre-rebrand purple: the welcome hero, the empty gauge, the active
  gauge, the calculator + results pair, and the full BMI snapshot card
  with its three-entry history trend. Each scenario replays the exact
  data state of the capture it replaces (24 y / 181 cm / 67 kg giving
  BMI 20.45 for the active states, the 67 -> 70 -> 88 kg ledger for the
  snapshot), and the snapshot frame grew to 889 x 1150 because the
  rebranded card no longer fits the old 781 px window. Filenames are
  unchanged, so the README markup is untouched;
  `assets/signature.b3sum` and the `assets/signature-assets.md` table
  rows move in the same commit per the documented refresh policy.

- **A depth responsive audit at the 375 x 667 floor came back clean
  (night-style-2, recorded in docs/responsive-audit-375.md).** Every
  pager section was stepped end to end in a real headless browser at
  the owner's smallest supported viewport (plus the 667 x 375
  landscape rotation) under a DOM-wide scanner that flags page-level
  horizontal scroll and out-of-bounds boxes; the success modal,
  language picker, Secure Export modal, the scrollable nav chip bar,
  and a live-generated share card were exercised on top. Zero
  overflow findings on every surface - the document records the
  method, the per-surface results, and the re-run trigger.

- **The wallpaper stack lifted out of near-black into a visible,
  moody masterclass backdrop (night-style-2).** Four layers were
  stacking to almost total darkness - desktop dimmed the wallpaper to
  40% brightness under a 25-45% black gradient, mobile ran it at 50%
  opacity under a 45-65% gradient. The wallpaper now renders at 55%
  brightness on desktop / 65% opacity on touch devices, and the
  overlays ease to 16-32% (desktop) and 28-45% (mobile), so the
  blackhole art actually reads while the content glass keeps its
  contrast; the stale comments that quoted the old values follow.

- **Encrypted exports moved to format identifier `bmi-encrypted-v3`
  (night-style-2, owner call).** New backups emit v3 while the cipher
  stack is unchanged (AES-256-GCM, Argon2id with PBKDF2 legacy
  fallback, SHA-256 ciphertext checksum); decrypt, `isEncrypted`, and
  the import preview all still accept legacy `bmi-encrypted-v1`
  payloads, so every existing export remains readable and the
  fixture-based tests now double as backward-compatibility coverage.
  SECURITY.md, DORMANT.md, and docs/furthermore.md document the new
  identifier.

- **The share card footer dropped the purple gradient brand line for
  the site footer's quiet grey (night-style-2).** The line used to
  render `BMI Stellar - by rezky_nightky (oxyzenQ) - vN` through a
  five-stop violet-to-lavender text gradient with a version suffix;
  it now reads the plain neutral `curiosity - by oxyzenQ` - the
  owner's zelynic masterclass theme name - in the card's muted grey
  tier (rgba(255,255,255,0.56)) above the existing faint meta row, so
  the brand signature stays subordinate exactly like the site footer.
  The version suffix, the `getAppVersionShort` import, the
  `share.card_branding` key in all four locales, and its test mock
  are removed with it; the file lands at 961 lines (963 -> 961, ledger synced).

- **The share card's canvas joined the brand: a purple-black gradient
  background and every canvas purple hue-converged (night-style-2).**
  The card base was flat `#000000` with a 3% purple whisper; it now
  paints a vertical brand-hue gradient (`#1b0a30` through `#0d0518`
  into black) with the existing radial depth layer promoted to a real
  `rgba(168,85,247,0.13)` glow at the same center, so the top of the
  card visibly carries the zelynic brand purple before fading to
  void. All 28 remaining canvas purple literals (frame stroke, crown,
  aura, pill strokes, the PREMIUM brand ramp) follow the same
  one-hue map as the stylesheet tree; the file also drops 6 lines
  below its 969 watermark (963 now recorded in the ratchet ledger).

- **Every purple in the UI now converges on the zelynic brand purple
  #A855F7 (RGB 168,85,247), the cosmostrix branding color shared
  across the owner's projects (night-style-2).** The stylesheet tree
  carried five different purple hues (128,0,255 neon, 139,92,246
  violet, 154,77,255 cosmic-blue, 147,51,234 plum, plus indigo-leaning
  anchors 91,33,182 / 91,76,224); a repo-wide hue inventory found 69
  literals and every one now maps to the brand hue with its alpha and
  luminance role preserved - the violet/purple/neon ladders are
  alpha steps of #A855F7, the button/void gradients ride its
  tailwind-purple dark ramp (#6b21a8 / #7e22ce / #581c87 on the
  retinted brand-hue near-black #120420), and the light tiers land on
  #c084fc / #e9d5ff. The brand contract is documented at the top of
  tokens.css; dev-console cosmetics (trace, warn-dev, dev-diagnostics)
  and inert component fallbacks follow the same hue, and the
  share-card canvas gets its own brand pass in the entries below.

- **A stylesheet hygiene pass cleared the dead weight from the
  design-token layer (night-style-1).** Cross-referencing every class
  and custom property against all consumers (markup, svelte style
  blocks, ts inline styles, static html) removed the never-landed
  `.section-header-v2` refactor spread across seven stylesheets, the
  unused `.notify-backdrop` and `.warn-ic`/`.warn-ic-lg` rules, three
  tokens orphaned by them, and 137 zombie design tokens - unused
  palette steps, dead glass/plasma knobs, the four `--wallpaper-*`
  duplicates of `page-theme.ts` THEME_URLS, and the unused `--z-overlay`
  plus `--modal-z-top`/`--modal-z-staging` aliases - together with the
  dead `--pager-edge-fade`, the four unread `--ref-row-accent`
  declarations, and the Layer 2 line of the z-index ladder doc.
  tokens.css fell from 641 to 491 lines, below the 600 ratchet, so its
  ledger entry is removed in the same change; the audit now reports
  zero zombie classes and zero unconsumed stylesheet tokens. The
  remaining residue is also resolved: all 21 pre-existing dangling
  `var()` references are now bound to real values - thirteen new
  family-consistent tokens (`--w-40`, `--sd-65`, `--sg-18`,
  `--blue-25`, `--deep-void-50`, the `--cat-*-50` scale quarter,
  `--slate-300-solid`, `--violet-300-solid`, `--green-500-solid`,
  `--cyan-500-solid`) plus remaps onto existing tokens whose value
  already matched (`--warn-amber`, `--red-500-solid`, `--slate-500-solid`,
  `--violet-30`/`--violet-20`), so every fallback that shipped is
  preserved bit-for-bit; the sparkline crosshairs move from
  presentation attributes (where `var()` is invalid) to style
  attributes, and the gauge-skeleton zone bar now uses the same
  `--cat-*-50` ramp as the risk scale. The set-but-never-read
  `--gauge-pulse-dur` chain in BmiRadialGauge is gone too: the unused
  state, its tier assignment, the inline custom property, and the two
  orphaned `GAUGE.PULSE_DUR_*` constants in animation-config.

- **The welcome-page logo, the share-card gauge, and the container
  hover language were refined (night-engrave-1).** The hero avatar
  served the same 512px/282KB master PNG for every `srcset` slot, so
  the width descriptors did nothing; the slots now point at the real
  master assets they name (128/192/256/512) and the default `src`
  dropped to the 256px master, so the browser always lands on the
  smallest file that still covers the layout size at the current
  device pixel ratio - 108px @1x pulls 20KB instead of 282KB while 3x
  viewports still receive the 512px master for full sharpness. The
  generated result card drew its BMI circle at radius 52 beside the
  150px numeral; after an operator field test asked for +1.5x again the
  circle now runs at radius 96 as a top-right corner stamp at (890,
  190), with all dependent weights rescaled (track stroke 12, marker
  dot 13/10 at a 3.5 outline, labels 33/25px) and the geometry verified
  against the card grid: the track edge clears the header text, the
  divider fade and the category pill.
  The glass containers (`.bmi-card`, `.footer-disclaimer`,
  `.about-card`, `.gauge-container`, `.reference-table`,
  `.form-card`) no longer run the hover shine sweep: the 200% x 200%
  `::before` gradient layer, its `:hover` trigger and the two mobile
  defense blocks that hid the pseudo-elements are gone, while the
  clipping containment rule stays because absolutely positioned
  children depend on it; hover now rests on the lift and border
  transition only.

- **The five README demo screenshots were re-shot against the live
  production build.** All five `assets/demo-bmi-stellar-*.png` surfaces
  (home page, gauge, gauge active, results, snapshot) were captured from
  a real browser session on the `vite preview` build with the new 2026
  Stellar mark and the new space wallpaper visible, showing `Art: Space`
  in the nav. The data story is preserved and verified against the
  published formulas: metric 24y/181 cm/67 kg male at activity 1.725x
  renders BMI 20.45, BMI prime 0.82, ideal range 60.6-81.9 kg, and TDEE
  2909 kcal/day; the snapshot accumulates the same three history entries
  (20.45, 21.37, 26.86) for a 79% progress bar, a 26.86 current, a 21.37
  best, and the target 22.00. Captured at 1.5x pipeline scale (Lanczos
  downsize to the recorded pixel dims) and re-signed: the five BLAKE3
  rows in `signature.b3sum` and `signature-assets.md` moved with the
  bytes. _(this commit)_

- **Wallpaper refresh: the space art swaps to the 2026 oxyzenQ plate, and
  a fourth theme "Telescopic Cosmic" lands.** The `space` theme now
  renders `static/images/oxyzenq-lite.webp` (the neon-purple OXYZENQ
  space scene; 59 KB WebP, down from a 672 KB PNG source), replacing the
  retired `oxyzen-zenlysium.webp`. The new `telescopic` theme ships
  `static/images/telescopic-cosmic.webp` (a radio dish beaming into a
  purple galaxy; 234 KB WebP, down from a 10.6 MB PNG source), wired
  through every sync point: `page-theme.ts` (`THEMES`/`THEME_URLS`), the
  `--wallpaper-*` tokens, the pre-paint `app.html` map, `THEME_LABELS`,
  the pager theme classes, and all four locales. Both arts are WebP at
  1920 px (quality 80, encoder effort 6) per the recipe now recorded in
  `assets/tools.md`. The 600-line ratchet watermarks for the four touched
  legacy files each moved +1 with the feature (`ja.ts` 677, `zh.ts` 632,
  `+page.svelte` 940, `tokens.css` 641) — visible debt in the diff, and
  the ratchet still only moves down between features. _(this commit)_

- **Brand surface swapped to the 2026 Stellar mark, with rounded PWA
  derivatives.** The 1254×1254 master plate
  (`docs/assets/bmi-logo-masters.png`) now carries the new neon-purple
  emblem art (byte-identical to the owner upload), and all seven
  web-facing PWA derivatives (128, 180, 192, 216, 256, 512, 1024) were
  regenerated with rounded corners — a 68 px CopyOpacity alpha mask cut
  at the master size, then a Lanczos downscale; the exact recipe is
  recorded in the new `assets/tools.md` (the bmi mirror of zelynic's
  local-tools notes). The maskable tile stays opaque and
  square-cornered: the emblem sits inside the PWA safe zone (72% scale)
  on the art's own background color. The BLAKE3 signature rows and
  `signature.b3sum` moved in the same commit per the refresh policy.
  _(this commit)_

- **GitHub Actions pins healed to full 40-hex SHAs, with the zelynic-aligned
  self-heal engine (night-improve-2).** All 30 `uses:` pins across the 8
  workflows moved from floating version tags to immutable release commit SHAs
  (`actions/checkout@<sha> # v7.0.1, SHA pin` style), with the release tag
  kept readable as a trailing comment. The heal landed through the new
  `scripts/ci/actions-version-sweep.sh` (`--dry-run` / `--apply`, annotated
  tags peeled, fail-closed write guard) and `scripts/gates/check-actions-pins
.sh` now enforces the shape (warn locally, strict in CI); both were proven
  live against a planted tag pin. Several pins had silently drifted 2-3
  majors behind (checkout v5, cache v5, download-artifact v6, upload-artifact
  v5, setup-node v6) because the old weekly lane only bumped inside a major;
  the rewired self-heal workflow now crosses majors the way zelynic's engine
  does and commits as `Internal research:` per the house convention.

- **LOC discipline tightened to the zelynic three-tier law (night-improve-7).**
  The single 1000-line cap is now three tiers: the 1000-line hard cap stays;
  a 600-line ratchet (`scripts/loc-ratchet.json`) records the 14 legacy core
  files at or above 600 lines at their current size and they may never grow;
  and `scripts/gates/check-scripts-loc.sh` enforces the 1000-line cap for
  `scripts/**` with zelynic's `# LOC_EXEMPT:` self-declared IOU marker. New
  source files must stay under 600 lines; existing debt can only shrink.

- **scripts/ tree reorganization (zelynic-aligned layout).** The flat
  `scripts/` directory now follows the zelynic gate discipline: atomic gates
  live in `scripts/gates/` (one concern per file), the version manager moved
  to `scripts/dev/version-to.ts` (renamed from `scripts/bmi-update-version.ts`;
  the `bun run bmi-update-version` and `bmi-bump:*` aliases keep working),
  shared gate code lives in `scripts/lib/`, and `scripts/ci/` is reserved for
  CI-lane helpers. All `package.json` script paths and living-doc references
  were re-pointed; no gate behavior changed.

- **`scripts/build.sh` speaks the zelynic `-q` / `--quiet` essentials
  contract (night-improve-6).** The flag reduces a gate run to per-step
  `OK` / `FAIL` verdict lines with no banners and no streamed step output
  (the CI shape); a failed step still prints the tail of its log so the
  failure stays diagnosable without a re-run. The argument parser no
  longer silently ignores a second positional argument - a mistyped
  invocation fails loud with exit 2 instead of quietly running the wrong
  gate. Verified with `bash -n`, `shellcheck -x`, the audit lane under
  `-q`, and the full gate-keepers lane.

- **The BLAKE3 signature lock for the brand surface.** Every image
  under `assets/`, `docs/assets/`, and `static/assets/` (the five demo
  captures, the logo master, and the eight PWA logo derivatives) now
  carries a recorded BLAKE3 digest in `assets/signature.b3sum`, with
  the policy and the verification commands documented in
  `assets/signature-assets.md`, so a future swap, duplicate, or
  re-encoded fake of the logo is detectable against the committed
  bytes. Digested with `b3sum 1.8.7` (proven against the published
  known-answer vectors) and cross-verified against an independent
  BLAKE3 implementation. The new `scripts/gates/check-signature-assets
.sh` enforces both directions in the gate-keepers lane (section 12): a
  modified or unlisted image fails, a listed-but-vanished file fails,
  and CI installs and known-answer-proofs `b3sum` itself so the gate
  never silently skips.

### Fixed

- **The automatic update check no longer fires on every load (LTS
  readiness audit).** The timer-driven check now runs at most once
  every 12 hours per device (`shouldRunAutoUpdateCheck` +
  `bmi.updateCheckAt`; failed or offline attempts are not recorded so
  the next load retries), while manual checks in About and
  service-worker-driven confirmations stay immediate. Proven live at
  the network level: seeded key, zero requests across a reload;
  cleared key, exactly one request pair. Three new unit tests cover
  the helper; the README Limitations line states the throttled
  behavior. The full end-to-end real-usage audit (every computed
  number verified exact against its formula in a real browser, 515
  tests green) is recorded in `docs/AUDIT-LTS-2026-11.md`.

- **CI audit failures** — `bun audit` reported 17 vulnerabilities in transitive deps after a dormant period. Bumped `overrides` (undici ^7.29.0, tar ^7.5.22, postcss ^8.5.25, brace-expansion ^5.0.9) and dev-dep `@sveltejs/kit` 2.60.1 → 2.70.2. Result: 0 vulnerabilities. _(eff8369)_
- **Missing local gatekeeper** — added `scripts/build.sh` (5 modes: `check-all`, `quick`, `audit`, `test`, `build`) that mirrors `.github/workflows/ci.yml` step-by-step. _(eff8369)_
- **Error page type-check failure** — svelte-check 4.7.x rejects type arguments on `$props()`, breaking type-check in CI and the weekly maintenance workflow. Replaced the generic form with a type annotation on the `$props()` variable in `src/routes/+error.svelte`; the props object stays intact because destructuring is disallowed in SvelteKit route components. _(d7b6836)_
- **Dependency audit red gate** — `bun audit` reported 22 advisories (7 high) against the committed lockfile. Refreshed within pinned ranges via targeted override bumps: vitest 4.1.12, undici ^7.29.1, brace-expansion ^5.0.12, devalue ^5.9.3, source-map-js ^1.2.2, postcss-selector-parser ^7.1.6, `@humanfs/node` ^0.16.8. Advisories with no fix inside the pinned majors (glob, minimatch, SvelteKit 2, deepmerge) are now tracked by the audit policy instead of failing the gate. _(7ae8ed0)_
- **License upgrade to AGPL-3.0** — upgraded the project license from GPL-3.0-only to AGPL-3.0-only (GNU Affero General Public License v3, 19 November 2007): replaced `LICENSE` with the canonical AGPL text, rewrote the SPDX header in every core file, set the manifest license to `AGPL-3.0-only`, updated the user-facing license label in the About section, and synced README, TRADEMARK.md, and DORMANT.md references. Historical entries keep their original license names. _(this commit)_
- **Untrusted import file hardening** — history import/export record validation only checked `typeof === 'number'`, so JSON literals like `1e999` (parsed as `Infinity`) and far-future timestamps from hostile or corrupted files could pass the legacy checksum gate and persist into history storage, corrupting `Date` handling, sparkline scaling, and CSV/ISO formatting downstream. Record validation now rejects non-finite values, enforces the same bounds the calculator applies (`INPUT_LIMITS`), caps timestamps with a 24-hour clock-skew allowance, and validates the age field. CSV category mapping now reuses the shared `classifyBmi`/`getCategoryLabel` helpers instead of duplicating the classification thresholds. Six regression tests cover the non-finite, out-of-bounds, far-future, and negative-age vectors plus the no-over-tightening control. _(this commit)_
- **Validated history read path** — the display and write-back reads (`BmiHistorySparkline`, `BmiSnapshot`, `BmiForm` export summary, `saveBmiToHistory`) still trusted raw storage contents, so records that predate the import hardening or enter via IndexedDB backup restore could reach the UI as an Infinity best-BMI badge, broken sparkline scaling, or endlessly re-persisted poison. Added a single validated accessor `readBmiHistory()` in `bmi-history.ts` that reuses the hardened `isValidRecord` guard from `history-io.ts`; all four consumers now share it and every save purges poison from storage (self-healing). Six tests cover the poisoned read via a raw `1e999` JSON literal, non-array payloads, malformed JSON, legacy no-age records, the self-healing save, and signature dedupe. _(this commit)_

### Changed

- **README test-lane counts synced** — 464/30 → 512/34 after the paranoid-masterclass hardening suites (math precision, IndexedDB atomicity, KDF worker transport, PWA offline logic). _(this commit)_
- **PWA update logic covered and offline path proven** — new 12-test suite covers commit-id normalization, exact-equality commit matching (prefix collisions rejected), version/commit update decisions, and the offline update check (explicit `offline` status with zero fetches). Verified live in airplane mode: after the service worker precached 69 assets, the app reloaded from cache and generated a real `bmi-encrypted-v1` backup (Argon2id 64 MiB × 3 + AES-256-GCM) with the network severed. _(this commit)_
- **Argon2id offloaded to an inline Web Worker** — the 64 MiB × 3 key derivation blocked the main thread for ~4.3 s during encrypted export/import (measured on a production build). It now runs in a bundled inline worker (`?worker&inline`, offline-safe): the same import shows a 50 ms max frame gap with the UI fully responsive. Worker failures fall back to the main thread with byte-identical hashes; construction failures retry, post-start crashes latch the worker off for the session. AES-GCM remains async WebCrypto. _(this commit)_
- **IndexedDB writes settle on transaction commit** — `dbSet`, `dbRemove`, `dbMetaSet`, `dbBackupSave`, and `dbBackupDelete` resolved on request-level success, which fires _before_ the transaction commits; a quota abort or browser kill during the commit phase resolved the write successfully while the data silently rolled back. All five helpers now resolve on `tx.oncomplete` and reject on `tx.onabort`/`tx.onerror`, and a new 8-test atomicity suite proves rollback: an aborted write leaves the previous value intact and a mid-commit failure is always observed by the caller. _(b62bdc4)_
- **Exact unit conversion constants and unit-tested TDEE math** — replaced the truncated pound constant (0.453592) with the exact 1959 international value (0.45359237), removed its duplicated inline copy from the BMR block, and extracted the Mifflin-St Jeor BMR and the five published activity factors (1.2/1.375/1.55/1.725/1.9) into pure, unit-tested functions in `bmi-calculator.ts`. New 21-test precision suite covers extreme-but-valid inputs (50 cm, 250 cm, 10 kg, 300 kg, unit ceilings), sub-1e-12 conversion error, and exact BMR/TDEE values at ages 1–120. _(4cf48c1)_
- **CSP `img-src` hardened to an explicit allowlist** — the production Content Security Policy allowed `img-src https:`, letting any HTTPS host serve images. If an XSS had ever been found, an attacker could have exfiltrated data through image loads (`<img src="https://attacker.example/log?data=…">`). A full source sweep confirmed nothing loads remote images (hero logo, favicons, manifest icons, and wallpapers are all same-origin; the share card exports through `blob:`; Ko-fi appears only as a README badge, never inside the app), so the wildcard is now removed: `img-src 'self' data: blob:`, with named Vercel preview hosts added only on non-production deployments. Verified live against a production build: the strict header is served, logo and wallpapers render, and the Save Image blob export runs with zero CSP violations. CSP strictness documented in SECURITY.md and README.md. _(this commit)_
- **Documentation sync** — corrected 11 discrepancies across README.md, DORMANT.md, BRANDING.md, and docs/furthermore.md (test counts, CSS cascade count, storage keys, lazy-load registry, CI/CD workflow inventory, accent color hex values, release-process gate). _(e29e94b)_
- **Policy-gated dependency audit** — `audit:deps` now runs `scripts/audit-deps.ts` instead of raw `bun audit`: critical/high/moderate advisories fail the gate unless an unexpired entry in `scripts/audit-allowlist.json` accepts them, low advisories warn. Expired, stale, or severity-mismatched allowlist entries fail closed, so the acceptance list cannot rot into a permanent silence switch. _(this commit)_
- **CI timeout hardening** — added `timeout-minutes` to the jobs that lacked it (CI 15, Documentation CI 10, release validate-tag 5, release build/upload 20), so a hung runner fails fast instead of burning the 6-hour GitHub default. Every scheduled and push-triggered workflow now carries an explicit job timeout. Also bumped the PWA manifest cache-buster in `app.html` from `21.5.0` to the current version so installed clients re-fetch `manifest.json`. _(this commit)_
- **Self-heal push hardening** — the weekly action-version workflow now fetches and rebases between push attempts and exits non-zero when all attempts are exhausted, instead of reporting a silent success while the version bump never landed. _(this commit)_
- **Offline precache diet** — moved the 1254×1254 brand master (`bmi-logo-masters.png`, 1.0 MB) from `static/assets/` to `docs/assets/`. The service worker precaches every file under `static/`, and the master was referenced by no manifest, page, or style — only by the branding docs. Web-facing PWA derivatives (192 through 1024) stay in `static/assets/` unchanged, so install icons, favicon, and maskable icons stay pixel-identical; installs now ship about 1 MB less on first load. BRANDING.md updated to the new path. _(this commit)_
- **README synced to the zelynic convention** — rebuilt `README.md` on the owner's mature-project template: license header comments, an AI-agents notice, centered hero with tagline and flavor quote, badge row (version + license + Ko-fi), a "Why bmi?" section with a mechanism-anchored edge table and a vs-typical-tools comparison, honest limitations (screening metrics, unencrypted at-rest local storage, forgeable legacy checksums), a layered architecture diagram, philosophy (IS / NEVER BE + maintenance mode), a test-lane table (464 tests, 30 suites — refreshed from the stale 452/29), release verification, the trademark and forking policy, and the closing documentation-disclaimer block. Added `AI_AGENTS_READ_THIS.md` adapted to bmi's single AGPL-3.0-only license. Restored the three version-sync anchors (`BMI Stellar v21.8` display string, `badge/version-v21.8-` badge, `alt="Version v21.8"`) so `bmi-update-version` syncs the README again instead of skipping it — verified with a `--dry-run` reporting all three "already current". BRANDING.md: removed the stale all-caps-hero row that referenced a hero the README no longer has. _(this commit)_

### License

- **Pricing restructured to the White-Label Focus ladder.** BMI Stellar
  is positioned as local-first health infrastructure. Added Professional
  ($999), Business ($2,199), Enterprise Internal ($14,999), and
  White-Label/OEM ($49,999/year or $99,999 one-time + 20%). Personal
  (Free) and Individual ($99) unchanged. Docs-only; no code changes.

### Changed

- **The dev-lane version manager became the zelynic shell entry.**
  `scripts/dev/version-to.ts` is now `scripts/dev/version-to.sh` - a
  self-contained bash port runnable exactly like zelynic's
  `./scripts/dev/version-to.sh`: direct execution with no bun
  invocation, the bare call prints the current version and usage,
  `v`-prefixed or bare semver sets an absolute version, the
  `patch|minor|major` bump words survive from the TypeScript tool, and
  the zelynic `--commit` flag stages the touched surfaces and commits
  them as `chore: prepare for release vX.Y.Z` (the RELEASE.md
  convention). Every surface contract is preserved (package.json
  source of truth, the README current-release line with its honest
  absent-surface probes, the DORMANT.md capsule, the CHANGELOG.md
  splice under `## [Unreleased]`, and `--dry-run` writes nothing);
  `--commit` refuses an unchanged tree and stages only the four
  surfaces, and `bun run bmi-update-version` / `bmi-bump:patch|minor|major`
  keep working through the repointed package scripts. One
  implementation, one file - no dual version manager to drift.
  _(this commit)_

- **Release artifacts verify with SHA-512 sidecar checksums.** The
  release pipeline (`.github/workflows/release.yml`) writes
  `sha512sum` sidecars (`bmi-stellar-*-<TAG>.zip.sha512sum`) instead of
  SHA-256, the GitHub Release upload list carries the new extension,
  and the README release-verification block plus the
  `.github/RELEASE.md` artifacts table follow. Already-published
  releases keep their `.sha256` sidecars; the next tag is
  the first one verified with `sha512sum -c`. The app-internal
  integrity hashes (the AES-GCM backup envelope checksum and the
  HMAC-SHA256 export signatures) are untouched - different lane,
  different contract. _(this commit)_
- **Space is the out-of-box wallpaper theme.** Fresh visitors now
  land on the space wallpaper (`oxyzenq-lite.webp`) instead of
  blackhole: the Svelte state default (`+page.svelte`), the
  pre-paint CSS fallback (`--wallpaper-current` in `tokens.css`),
  and the theme button's pressed semantics (`aria-pressed` reports
  unpressed only for the factory default) move together, so SSR
  markup, the no-JS wallpaper, and hydration stay in agreement.
  Returning visitors keep their saved `bmi.wallpaperTheme` choice -
  the anti-flash inline script in `app.html` applies stored values
  only and needs no change. _(this commit)_
- **The website displays the full semver release version.** The About
  section label read `Stellar v80.0` for a `80.0.0` release because
  `getAppVersionShort()` stripped the patch segment; the helper is
  now `getAppVersionDisplay()` and returns the exact `package.json`
  version (fallback `0.0.0`), so the About label, the hero edition
  line, and the document title all read `v80.0.0`. The README
  release line carries the same full `vX.Y.Z` form - one version
  format everywhere. Backup envelopes and the PWA version compare
  already
  consumed the raw full version and are untouched. _(this commit)_
- **The tag convention drops the Stellar prefix - one version format
  everywhere.** Release tags are now plain semver
  (`v<major>.<minor>.<patch>`, for example `v80.0.0`) matching
  `package.json` exactly, replacing the short
  `Stellar-v<major>.<minor>` shape. The release workflow triggers on
  `v*` tags and validates the tag against the full package.json
  version instead of the major.minor pair; version-to.sh rewrites
  every README surface to the full `vX.Y.Z` form (its
  current-release probe accepts the retired short shape so a bump
  migrates it in place), commits as `chore: prepare for release
vX.Y.Z`, and splices a plain `## [X.Y.Z]` changelog heading;
  check-version-sync polices the full form and fails a lingering
  short-form surface, so the README surface migrates in the same
  commit. Already-published `Stellar-v*` tags keep their names; the
  first `v*` tag is the next release. _(this commit)_

- **Release tags accept a pre-release suffix (`vX.Y.Z-<suffix>`).** A
  tag like `v80.0.0-night.1` now rides the same pipeline: the release
  workflow validates the suffix shape (syntax only - the tag shape is
  the channel, no whitelist to maintain), classifies it with the
  pre-release branch first (a glob * crosses '-'), flags the GitHub
  Release as a pre-release that is never marked "latest", and computes
  stable release notes from the nearest previous STABLE tag so a
  skipped pre-release never truncates a stable's changelog.
  version-to.sh accepts the suffix on every surface (package.json,
  the four README surfaces, the DORMANT.md capsule, the changelog
  heading) and its bump words operate on the numeric core (patch from
  `80.0.0-night.1` gives `80.0.1`); check-version-sync polices the
  same shape everywhere. The zelynic release contract, mirrored.
  _(this commit)_

### Removed

- **Dormant static-deploy config** — removed `svelte.config.static.js` and its `@sveltejs/adapter-static` devDependency. The project deploys via `@sveltejs/adapter-vercel` (`svelte.config.js`); the alternate static config was referenced by no build, script, or doc — only by tolerant workflow path filters and a `|| true` release-staging copy, all of which are cleaned up in the same change. _(this commit)_

---

## [21.7.0] — Stellar-v21.7

### Fixed

- **svelte-check compatibility** — pinned Node.js to v22 LTS in CI after `svelte-check` started failing on Node 24. _(3f4a1e4)_
- **Maintenance deps regression** — reverted a broken weekly dependency bump and re-pinned `typescript` to a known-good version. _(f16f9b1)_
- **Lint error in `+error.svelte`** — resolved `svelte/valid-prop-names-in-kit-pages` after a SvelteKit schema change. _(5ea270f)_

### Changed

- **Release workflow simplification** — streamlined `release.yml` and accompanying docs. _(4fdd307)_
- **Test suite cleanup** — removed future-roadmap placeholders and duplicate test bloat. _(2a19413)_

### Chore

- Weekly dependency refresh, GitHub Action version self-heal, prettier formatting pass on `+error.svelte`. _(c56b18f, ef385b8, e5297f8, ad9e263)_

---

## [21.6.0] — Stellar-v21.6

### Fixed

- **10 dependency vulnerabilities** — resolved advisories in `undici`, `tar`, and `vite` via `package.json` overrides without breaking the frozen lockfile. _(30d77eb)_
- **esbuild GHSA-gv7w-rqvm-qjhr** — pinned `esbuild` to a patched version. _(78d4f02)_

### Changed

- **Workflow rename** — `auto-update.yml` → `maintenance.yml` for ecosystem consistency. _(2e76156)_
- **Owner contact email** — obfuscated to deter scraping. _(5a7e0eb)_

### Chore

- Three weekly lockfile refreshes via the new maintenance workflow. _(fca70bd, 11dad7e, abce00e)_

---

## [21.5.0] — Stellar-v21.5

### Fixed

- **PWA false-positive update loop** — `v21.5` shipped a regression where the service-worker update detector repeatedly prompted users to refresh. Reworked the version-stability check so first-load false positives no longer fire. _(6280a95)_
- **Storage write ordering** — hardened the localStorage write sequence to prevent partial writes during tab teardown. _(1aa1d8f)_
- **PWA commit compare** — fixed a bug where comparing service-worker commits could miss an update when the byte length was identical but the hash differed. _(1aa1d8f)_
- **BMI null safety** — added explicit null guards in the BMI calculation pipeline to prevent `NaN` propagation when inputs are cleared mid-typing. _(1aa1d8f)_

### Changed

- **CI naming and author identity** — standardized workflow names and commit author identity for the maintenance bot. _(91a38a5)_
- **Security docs tightened** — refined the privacy boundary and scope sections in `SECURITY.md`. _(9e898a3)_

---

## [21.4.0] — Stellar-v21.4

### Changed

- **Rebrand to masters logo** — replaced the legacy `bmi-logo-masters.png` with a new 1254×1254 RGBA master asset, regenerated all derived sizes (128, 180, 192, 216, 256, 512, 512-maskable, 1024), and removed legacy asset files. _(84418e6, dd87777, 87f5dd0, 4005f15, 92667d6)_
- **Touch targets** — improved minimum tap-target sizes across the pager and form controls. _(84418e6)_

### Added

- **Trademark and branding guidelines** — introduced `TRADEMARK.md` and `BRANDING.md` governing name, logo, and color usage. _(0aa47ed, 8ac6387)_

### Chore

- Hardened direct dependency update flow, tightened workflow path filters, simplified `.gitignore`, normalized nightbot maintenance, prettier pass on `furthermore.md`. _(d5a2fed, 3c224e1, 4c0c12c, e245c9d, c7fd036, d76ad8a, afc4ff7, a404ad1)_

---

## [21.3.0] — Stellar-v21.3

### Added

- **Dormant maintenance guide** — introduced `DORMANT.md` as the canonical wake-up checklist for long quiet periods. _(4eed226)_
- **PWA audits hardened** — added `check-pwa-offline-shell.ts` and tightened the offline-shell verification gate. _(b6f9ae6)_

### Changed

- **Direct weekly maintenance** — switched the dependency-update workflow from PR-first to direct-commit (with read-only validation) to reduce friction. _(cc49e3a)_
- **License consolidation** — removed a stray `LICENSE.md` and consolidated on the GPL-3.0 `LICENSE` file. _(6c42435, 6216873)_

### Chore

- Six weekly dependency refreshes, multiple `chore(deps)` bumps. _(47b6b79, 8d2c438, c90cdb0, 4d60e3c, d3e6515, 98d12c8, ab72db0, 04276c8)_
- Misc refactors across utilities. _(8ad6554)_
- README logo alt-text and badges. _(ab72db0, 04276c8)_

---

## [21.2.0] — Stellar-v21.2

### Fixed

- **Mobile viewport edge** — polished layout overflow on small-width viewports. _(054eaa2)_
- **UX consistency cleanup** — visual pass across pager, gauge, and form. _(4108783)_

### Changed

- **Verify script robustness** — improved error reporting in the local verify script. _(ede7f50)_

### Chore

- Dependency update. _(321d13f)_

---

## [21.1.0] — Stellar-v21.1

### Fixed

- **Masterclass UI improvements** — multiple UX/UI consistency passes (v1–v4 iteration cycle). _(183bd03, 0eb237e, 588eb1f, 777e002)_
- **Notes feature** — small fixes for the in-app notes flow. _(222ae5d)_

---

## [21.0.0] — Stellar-v21.0

### Fixed

- **Service worker in dev preview** — fixed a bug where the service worker was incorrectly hooked in `vite dev`. _(62925f4)_
- **Accessibility / i18n / consistency** — critical pass on focus-visible contracts, universal unit symbols, removal of dead props, and documentation sync. _(31ca18b)_
- **ESLint formatting** — fixed formatting violations flagged by ESLint. _(46cdf7c)_
- **Twelve UX/UI consistency iterations** — comprehensive visual polish across all sections (v1 through v12). _(793412e, da9f1b3, 1cfdb30, eec297d, 0961987, da9f1b3, 06b1de8, 22c74fe)_

### Changed

- **Documentation masterclass rewrite** — rewrote all 5 core documentation files (README, BRANDING, SECURITY, TRADEMARK, furthermore) for accuracy and tone. _(4dfd3ec, bf622cd, bc72a10)_

### Chore

- Dependency update. _(508ed8f, 0299db1)_

---

## Maintenance Policy

This project follows a low-touch maintenance cadence. Between minor releases, automated workflows handle:

- **Weekly lockfile refresh** — `.github/workflows/maintenance.yml` runs `deno update --compatible --lockfile-only` every Sunday 03:00 UTC (10:00 WIB), validates the result against the full CI gate, then commits directly to `main`. The same workflow sweeps the Rust engine (night-frontier-Z6, `scripts/ci/sweep-rust-workspaces.sh`): `engine/argon2id/Cargo.lock` refreshes under a dependency-only diff and proves formatting, clippy strict, and wasm artifact parity before the bot commits it. Since night-learning-into-darkness-1 the lane also runs the AXP1-ZnQ (Architect's eXecution Protocol 1) address refresh right after the dependency update: the whole `repos-for-ci/` catalog is re-probed, the tested survivors are written back in authored order, and the one weekly commit carries deps AND addresses (see [docs/AXP1-ZnQ.md](docs/AXP1-ZnQ.md)).
- **Weekly security audit** — `.github/workflows/security-audit.yml` runs `deno task audit:deps` + policy checks every Sunday 03:30 UTC (10:30 WIB), a deliberate 30-minute offset after the lockfile refresh so the audit sees the fresh `deno.lock` instead of racing it. A companion job scans the Rust engine lockfile with pinned cargo-audit (`--deny warnings`, observation-only).
- **Weekly supply-chain defense verdict** — `.github/workflows/axp1-znq.yml` (AXP1-ZnQ, Architect's eXecution Protocol 1, night-solid-defense-1) chains off the dependency maintenance run: once the refreshed `deno.lock` is committed, the bot replays the maintenance remediation in an isolated scratch tree, re-audits it, and classifies every dangerous advisory by remediability — cleared by a compatible refresh = UPDATE-SOON (green with loud warnings), unfixable inside the pinned ranges or freshly pulled in by the refresh itself = CALL-OWNER (hard red). The verdict, the per-advisory classes, and remediation pointers land in the run summary; the engine self-tests its contract offline first (`deno task audit:axp1-znq --selftest`).
- **GitHub Action pin freshness** — the pre-commit advisory gate (`scripts/gates/check-actions-pins.sh`) re-reads every pin's freshness on each commit — silent when current, a named heal command when a pin is behind — and `scripts/ci/actions-version-sweep.sh --apply` heals on demand. The weekly server-side self-heal lane is retired; its standing Workflows-write PAT is exactly the credential the estate refuses to carry.
- **Weekly CodeQL** — `.github/workflows/codeql.yml` holds the Sunday 03:00 UTC (10:00 WIB) guardian anchor; the runtime-probe lane is retired (see [Unreleased]).

When waking the project after a dormant period, expect `deno task audit:deps` to flag advisories that were published in the interim — bump `overrides` in `package.json` (never weaken crypto deps) and re-run `./scripts/build.sh check-all`. Full guidance: [`DORMANT.md`](DORMANT.md).

---

_Link mapping: `[21.x.0]` sections correspond to the historic `Stellar-v21.x` tags; sections from the `v*` tag era onward match `package.json` directly. Commits referenced by short SHA can be inspected via `git show <sha>`._

## [Unreleased]

### Added

- **The un-blessed weekly PR expiry law (night-independent-8).** The owner asked the honest question the zero-secret era raises: if the weekly blessing never comes, does the pull request sit forever? GitHub has no native PR auto-expire, so the answer is a lane — `.github/workflows/pr-hygiene.yml` (daily 03:30 UTC, plus dispatch with a tunable `expiry_hours`, default 24) driving the new `scripts/ci/pr-hygiene.sh` engine: a REST + curl + jq sweep (no gh, no PAT, the per-run GITHUB_TOKEN with the API version header on every call) that walks the open pull-request queue once, selects exactly the weekly bot's namespace (`chore/(rust-)?deps-YYYY-MM-DD` — verified by unit tests that `night-*` research heads, named branches, and typo'd date shapes never match), computes age from the PR's own `created_at` (a UTC API fact, never the runner clock), and on `--apply` closes each expired one with a dated comment stating the law and deletes its branch. The design law: expiry costs nothing but the stale entry — the next Sunday lane re-opens a fresh pull request with fresh drift, so the open queue stays the live review queue and a multi-month pile can never form. Honesty rules identical to the actions-pin engine: an unreachable, rate-limited, or unparsable queue is an honest skip (nothing touched), a failed close is reported and retried next sweep, and a sweep that closed nothing while candidates existed fails the lane and names itself. Six filter unit tests live at `scripts/tests/pr-hygiene-filter-test.sh` (namespace match both lanes, zero-hour window, human-namespace immunity, typo immunity, comment JSON round-trip). The first live dispatch (PR #77, a real dated branch and pull request opened for the proof) caught one real bug through exactly these honesty rules: the engine's close rode `DELETE /pulls/:number`, which the REST API answers 404 — closing a pull request is a `PATCH` state transition (`state=closed`, verified live HTTP 200), and the branch delete rides `DELETE /git/refs/heads/<url-encoded-ref>` (the slash in the branch name encoded as %2F; a branch already gone by hand counts as the win, not a failure). The comment had landed, the engine reported the skip and failed the lane instead of pretending — then the fix landed and the proof re-ran. The second live proof (PR #78) completed the full arc from the engine itself: the sweep closed the pull request, posted the law comment, deleted the branch (HTTP 404 on the ref after the run, "closed #78 ... branch deleted" in the run log, lane success) — with one more real fix caught on the way: the lane's `contents:read` could not `DELETE /git/refs` (HTTP 403), so the permission block now carries `contents:write` (the branch-delete seat) beside `pull-requests:write`, both the per-run token's own scopes. Docs synced: docs/README.md (the lane row and the engine row), the PolinRider report's section 6 (the expiry law paragraph), INNOVATIONS.md and AXP1-ZnQ.md (the stale `actions-version-sweep.sh` references healed to the new engines), and the maintenance.yml lane row rewritten to the zero-secret ship shape.

- **The zylaxion engine port, whole (night-independent-7).** `scripts/gates/check-actions-pins.sh` grows from the 168-line shape check to the 774-line self-contained health engine (function and style, the mature reference's final form): four modes (`warn` default / `strict` blocks only on a known-stale verdict / `auto` heals minor-and-patch drift itself and stages for review / `off`), token resolution with no standing secret (`GITHUB_TOKEN` → `GH_TOKEN` → `gh auth token` → the machine's own git credential helper), every API read carrying the pinned `X-GitHub-Api-Version` date header, a content-hash verdict cache under `.git/bmi/actions-pins/` with a TTL and cold re-verification before any block or heal, the guarded `--apply` lane (python rewrite with per-line drift verification, backup-restore on any doubt, and the delta-shaped proof that nothing outside `.github/workflows/` moved), major-version moves reported and never auto-healed (a human call), and the honesty rules: a verdict that cannot be reached - offline, rate-limited (403), tool-missing - is an honest skip, exit 0, never a fake current and never a block. The old delegation to `scripts/ci/actions-version-sweep.sh` retired (the sweep script stays as history; the engine is the gate). Live-verified in the sandbox end-to-end: unauthenticated run degrades to 56 honest skips (exit 0), an authenticated strict run classified 51 pins kept at their latest release commit, 3 CodeQL pins behind (v2.27.4 pinned, v4.39.6 the current family), the guarded `--apply` rewrote exactly the 3 lines (SHA + comment form preserved), and the re-run reads all pins current. The dtolnay/rust-toolchain pins stay deliberately un-enlisted (their comments carry `@stable`, not a version token; the pinned SHA is a September 2026 non-tagged commit 13 behind the head, and moving a toolchain-channel SHA is an owner call) - recorded as the engine's own named skip.

- **The zero-secret weekly ship, the zylaxion law (night-independent-7).** The incident audit (the PolinRider report's new section 6) found all three zylaxion incident shapes alive in this repository's lanes, mechanically verified: (6.1) BOTH maintenance commit jobs hard-exited on the absent `MAINTENANCE_PAT` secret the owner had retired - the next Sunday lane would have died 15 minutes in; (6.2) the ship arm needed an org-admin bypass actor for bot-authored heads under the unattributed-changes rule, so with the PAT gone the weekly PRs could open but never merge - the exact stuck-merge incident; (6.3) the Task Ship workflow had fired 0 runs ever, because its `push: night-*` trigger can never fire for `GITHUB_TOKEN`-pushed branches (the documented recursion rule) - dead-on-arrival. The port: the maintenance lane now ships itself zero-secret (the zylaxion shape) - the commit job pushes a dated `chore/deps-YYYY-MM-DD` branch (superseding any same-day stub), opens the pull request with `github.token`, dispatches the estate gate onto the branch (workflow_dispatch is the one event the default token may fire - that is what puts the required check on the PR head), and arms the platform auto-merge with **rebase** (the ruleset's merge-and-rebase-only law; the squash-arm-against-the-law shape is the stuck incident itself); a new post-ship-witness job watches both endings inside its 17.5-minute wall: on MERGED it confirms the merge and re-dispatches the gate onto main when the merge commit carries no check runs, and on a red required-check conclusion it closes the PR and deletes the branch (the zero-parked-PR law). The rust lane rides the same shape (`chore/rust-deps-YYYY-MM-DD` + its own witness). pr-ship.yml keeps its proven seat for HUMAN-pushed `night-*` research branches (the token change: `github.token` direct, the PAT fallback retired everywhere - zero active `secrets.` reads remain). The wall-approval law is stated honestly in the report: a bot-authored PR parks the six pull_request lanes in `action_required` until one maintainer blessing, the required check never depends on the parked runs, and the zero-touch alternative was weighed and rejected (it re-introduces the standing credential the retirement abolished). Docs synced: the audit report (section 6 + the runbook), docs/README.md gates table, the doctor and gate-keepers wiring (the engine's verdict phrases), CHANGELOG.

- **The closed-queue law for the ship lane (night-independent-4).** The owner's automation wish was already half-built: the pr-ship lane needs no manual approval at all (`required_approving_review_count: 0` - the "manual approval" the owner feared does not exist) and squash-merges automatically once all five review lanes report green, a stricter proof surface than the PR mergeStateStatus (real workflow runs, the five-lane floor, a 40-minute poll). The missing half was the failure side: a red verdict only failed the lane and left the pull request open forever - the exact manual cleanup the owner refuses to do. A FAIL verdict now closes the pull request automatically (the failed lanes named in the close comment as the record) and deletes the head branch, so the open queue stays the live review queue and a failed weekly refresh self-cleans the same hour; the slot branches are recreated by the maintenance bot's next force-push, so closing costs nothing but the stale entry. Audit findings recorded in the PolinRider report's section 3: the weekly bot-authored merges now depend on the `main-quality-oxyzenQ` `OrganizationAdmin` bypass (with `MAINTENANCE_PAT` removed, `github.token` cannot merge bot-authored heads under the unattributed-changes rule) - an owner decision, not changed by the agent. (Superseded in part by night-independent-7: the weekly bot lanes now ship inside maintenance.yml itself; this law stands for pr-ship's human-pushed night-* heads.)

- **The PolinRider mechanical sweep (night-independent-3).** `docs/AUDIT-POLINRIDER-2026-12.md` records the audit against the North Korean supply-chain campaign's artifact classes, mechanically verified rather than assumed: python-loader markers (zero hits), space-padded payload lines (zero hits in tracked sources; the four long-line files inspected and legitimate — the base64 wasm blob is the digest-verified embedded engine, the rest are escaped locale strings and manifest rows), no `.vscode/` tasks, `prepare` as the only lifecycle hook (by design), no `conftest.py`, clean authorship and timestamps, history integrity hard-locked (the `main-safety-oxyzenQ` ruleset denies force-pushes and deletions with an empty bypass list), release commits GPG-verified on the GitHub side. Three owner action items recorded honestly: the `main-quality-oxyzenQ` bypass list still carries `OrganizationAdmin` always-bypass (the API read contradicts the intended "bypass list is empty" posture - removal needs org-admin authority the agent does not hold, and it conflicts with the owner's separate direct-to-main privilege); the live API read `allow_auto_merge` and `delete_branch_on_merge` as off at audit time while the owner reported enabling them; and the `secrets.MAINTENANCE_PAT || github.token` fallbacks in the workflows are the correct end state after the PAT removal and can be simplified to `github.token` at the owner's discretion.

- **The serde ban made mechanical (night-independent-5, the zejtron dep-bans seat).** The owner's independence law - serde may never enter the engine tree, "just for JSON" is bloat - was enforced only in memory: the tree is clean (31 lockfile entries, zero serde anywhere, the only grep hits live in gitignored `node_modules` READMEs), but nothing stopped a weekly refresh or a hand-edit from reintroducing it. Now the whole serde family (`serde`, `serde_json`, `serde_core`, `serde_derive` - the split packages carry their own names since serde 1.0.228, so banning `serde` alone leaves them reachable) is denied in `engine/argon2id/deny.toml` via `[[bans.deny]]` blocks AND re-checked by the new tool-free gate `scripts/gates/check-dep-bans.sh`, which reads every tracked `Cargo.lock` with plain grep and fails on any banned crate with no exceptions and no carve-outs. The gate rides three lanes: `scripts/build.sh check-all` (audit:dep-bans), the gate-keepers lane (section 8), and the pre-commit commit gate. Negative-tested: a scratch lockfile carrying `name = "serde"` fails the gate; the deny.toml TOML parses with all four family blocks.

- **Contributor Code of Conduct (night-independent-1).** `CODE_OF_CONDUCT.md` lands at the repository root: the Boring-and-Serious behavior contract adapted from Contributor Covenant 2.0, wrapped with the house SPDX header and the bottom disclaimer block, cross-referenced from the README documentation index, the `docs/README.md` governance table, and the `.github/CONTRIBUTING.md` participation clause. The enterprise triad (LICENSE, SECURITY.md, CODE_OF_CONDUCT.md) is now complete for the fiscal-host review.

### Fixed

- **deny.toml placement bug (night-independent-5, the CI lesson of the same change).** The serde ban landed its `[[bans.deny]]` blocks above the pre-existing `skip` list, and the TOML array-of-tables rule silently absorbed `skip` into the last deny entry - valid TOML, wrong shape, and cargo-deny 0.20.2's schema failed the wasm-provenance lane with `error[unexpected-keys]` on the CI run of `6acd85a`/`65d9978` (the check-all lane itself stayed green because it never runs cargo-deny - the local sandbox has no Rust toolchain, so the schema check never ran locally; the honest gap). Fix: the `skip` keys sit under `[bans]` above the deny blocks, with the placement law recorded as a comment in the file so the next ban edit cannot repeat the shape. Structure verified: `bans.skip` carries the four digest-ecosystem crates at the `[bans]` level, the four serde-family deny blocks carry only schema-legal keys.

- **CI Deno pin drift (night-independent-1).** The first CI run on `main` failed before the gate could start: the floating `denoland/setup-deno` install resolved Deno 2.9.9 while `.tool-versions` pins 2.9.8, and `scripts/build.sh` correctly fail-closed on the mismatch. Every workflow that installs Deno (ci, gate-keepers, proofs, release, maintenance, runtime-proof, security-audit, axp1-znq — nine setup blocks across eight files) now reads the pin out of `.tool-versions` in a dedicated step and feeds it to `setup-deno`'s `deno-version` input, so the CI install and the build.sh pin can never drift apart again — one bump surface, one owner (the zejtron explicit-toolchain law). No version was bumped: the workflows ride the existing 2.9.8 pin.

- **The squash arm against the merge-method law, and the docs the settings pass left behind (night-independent-7 follow-through).** The owner's post-audit ruleset pass ("hanya boleh merge dan rebase" — the quality ruleset's allowed merge methods are merge and rebase only now, squash removed) quietly policy-prohibited pr-ship.yml's squash arm: the lane would open the pull request, watch all five review lanes go green, then fail the merge with the exact zylaxion stuck-PR shape the port exists to prevent. The merge seat now rides `--rebase` (each task commit lands byte-for-byte, message and Signed-off-by trailer included — what the squash used to synthesize), and the lane's dispatch description, header law, and both gates tables follow. The live ruleset state is re-verified and recorded in the PolinRider report's section 3 postscript: `allow_auto_merge` on, `delete_branch_on_merge` on, the unattributed-changes rule off, the bypass list reduced to the repository Admin role (the owner's own privilege seat, the night-independent-4 stated intent), the safety ruleset unchanged. DORMANT.md's CI-during-dormancy section still described the retired MAINTENANCE_PAT direct-push ship and the one-commit maintenance shape — rewritten to the zero-secret law (dual dated-branch PR lanes, the per-run GITHUB_TOKEN, the dispatched required check, the rebase auto-merge arm, the post-ship witness, and the 24-hour PR Hygiene expiry), and `docs/furthermore.md`'s maintenance row left the same "direct commit flow" behind with it.

- **The parked-lane verdict and the merge seat (night-independent-7 follow-through, the live lesson of PR #79).** The first live run of the task ship lane after the zero-secret conversion caught the second regression the token change planted: the lane's pull request is authored by github-actions[bot] now, and every pull_request run on a bot-authored PR parks in action_required until a maintainer releases it — the platform escalation wall no setting bypasses — so the verdict's red-classification of action_required made the lane close its own pull request 31 seconds after opening it (all five pull_request runs parked, all five push runs green on the same head). The verdict now reads PUSH runs only — the branch head's own proof surface, present for every push and riding the same five lanes — and the parked pull_request runs re-prove the head after the owner's blessing, post-merge (the wall law the PolinRider report records). The same run exposed the read-only permission seat: the branch delete answered 403 live, and the pull request merge endpoint requires the Contents write seat by contract, so the permission block carries `contents: write` (the merge and branch-delete seat, the pr-hygiene law) beside `pull-requests: write`. The BEHIND path is healed in the same pass: `allow_update_branch` is off on this estate, so a failed update attempt is the expected shape and never gates the verdict — the pre-fix shape (the verdict inside the else) would have spun the full 40-attempt window on every BEHIND head, because the ruleset does not require the head to be current and a rebase merge replays the commits onto main's tip anyway.

- **The missing dispatch seat on the estate gate (night-independent-7 follow-through, the live 422).** The zero-secret ship's dispatch chain — both maintenance ship jobs run `gh workflow run ci.yml` onto the dated branch, and the post-ship witnesses dispatch it onto main — targeted a gate that never carried the `workflow_dispatch` trigger: a manual dispatch answered 422 ("Workflow does not have 'workflow_dispatch' trigger") and, under the lanes' own `set -euo pipefail`, every Sunday ship would have died right after opening the weekly pull request, before the auto-merge arm — the exact dead-trigger class the PolinRider report's section 6.3 claimed fixed, caught live before its first scheduled run. `ci.yml` carries the trigger now (the comment in the file records the law and the live lesson), and the task ship lane gains the same post-merge witness the maintenance lanes carry: a merge performed under the github-actions[bot] identity fires no push lanes on main (the recursion rule, verified live — the merge commit carried zero check runs), so the lane dispatches the estate gate onto the landed commit itself, under the `actions: write` seat.

- **The weekly queue reset — the expiry law gains its scheduler-independent seat (night-independent-8 follow-through, the 2026-12-12 re-verification).** The fresh re-verification of the expiry lane began with the engine re-proven live on the current tree: PR #84 (a sacrificial empty head on the dated `chore/deps-2026-12-12` branch, the exact #77 proof shape) — the read mode kept it inside the default 24-hour window and flagged it under the zero-hour dispatch shape, and the dispatched sweep (run 48948184219) completed success in thirty seconds end to end: the pull request closed at 07:40:41 UTC with the dated law comment under the github-actions[bot] identity, and its branch deleted (the ref answers 404). What the same pass observed is the reason this entry exists: the lane's first daily anchor (03:30 UTC on 2026-12-12, eleven hours after the lane landed) never fired, and the zejtron reference's janitor missed its first 03:00 UTC anchor the same morning — zero schedule-event runs in either repository at observation time, the registration-lag shape GitHub's schedule documentation warns about. The anti-spam guarantee cannot rest on a clock that has proven nothing yet, so the law gains a second seat: `maintenance.yml` now carries an always-on `queue-reset` job that runs the same engine (`scripts/ci/pr-hygiene.sh --apply`, the default 24-hour window) over the open queue on every run of the weekly workflow — changed week or no-change week alike — so a lane pull request the owner never blessed closes at the next Sunday even on a scheduler-silent day, and no parked pull request can outlive one week by construction. The job is never a ship precondition (the ship jobs do not need it and run in parallel), the fresh pull request the ship may open is minutes old and inside the window by construction, and a sweep that fails its own law fails the job red — the failure names itself, the ship is untouched. One engine, two trigger seats: day-by-day when the clock is alive, week-by-week when it is not. Docs synced: the `pr-hygiene.yml` header law, the `docs/README.md` engine and lane rows, and `DORMANT.md`'s dormancy section.

- **The PolinRider report re-verified one day later (night-independent-3, the 2026-12-12 fresh sweep).** Every mechanical class re-ran on the current `main` head and the verdict holds: no loader markers, no padded payload lines (the five over-500-char lines remain the legitimate wasm blob, Japanese locale escapes, and manifest rows), no `.vscode/` seat, `prepare` only in `package.json`, no `conftest.py`, and every `MAINTENANCE_PAT` mention is a retirement comment rather than a live `secrets.` read. The re-sweep's one new finding is a benign, explained shape: seven of the last twenty commits carry author-date ≠ commit-date, each the rebase-replay signature the merge-method law itself produces (the platform's rebase merge re-commits under `github-actions[bot]`, and PR #83's merge rode the documented owner-identity fallback) — not the rewrite-with-old-dates shape the campaign used; the agent commits remain unsigned, the documented honest gap. The live settings state re-read true again (merge and rebase only, the admin-role bypass seat, the empty safety bypass, auto-merge on), and the PolinRider report gains the dated re-verification record with the PR #84 expiry proof and the schedule observation, plus one doc heal: the re-verification command block referenced a machine-local sweep script path that does not exist in the repo — it now names the section-1 greps, portable to any clone.
