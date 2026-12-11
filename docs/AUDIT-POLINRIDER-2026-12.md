<!--
  SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
  SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial
-->

# AUDIT-POLINRIDER-2026-12 — The PolinRider Mechanical Sweep (night-independent-3)

Date: 2026-12-11 · Auditor: the resident agent (rezky_nightky identity) · Scope: `oxyzenQ-systems/zylaxium` @ `main` (pre-audit head `eedc3dd`, post-ban head `6acd85a`) plus its GitHub-side protection state read through the REST API.

Purpose: mechanically verify, not assume, that the repository carries none of the PolinRider supply-chain shapes — the North Korean campaign that planted malicious `conftest.py`/`utils/session.py` Python loaders, space-padded `node -i` payloads at the end of long `vite.config.js`/`package.json` lines, `.vscode/tasks.json` folderOpen tasks, and postinstall hooks, and which relied on unlocked branches and bypass actors to force-push rewritten history.

## 1. File-system anomaly scan

| #   | Check                                                                                                                                          | Verdict                            | Evidence                                                                                                                                                                                                                                                                                            |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.1 | Python loader markers (`ethereum`, `eth_`, `web3`, `helloipbot`, `subprocess` spawning node/deno/bun, `os.system`) across every tracked `*.py` | **PASS**                           | zero hits outside gitignored `node_modules`                                                                                                                                                                                                                                                         |
| 1.2 | Space-padded payload lines (the campaign's ~2000-trailing-space hiding trick) in tracked JS/TS/mjs/JSON                                        | **PASS**                           | `grep -nE " {100,}$"` over every tracked source file: zero hits                                                                                                                                                                                                                                     |
| 1.3 | Lines over 500 chars in tracked JS/TS/JSON                                                                                                     | **PASS (4 files, all legitimate)** | `src/lib/utils/kdf-wasm-embedded.ts:17` (89,292-char base64 wasm blob — digest-verified by the `wasm-provenance.sh` CI lane, fresh-build == recorded == embedded), `src/lib/i18n/locales/ja.ts:441,578` (escaped Japanese UI strings), `proofs/manifest.json:2,80` (JSON comment + tier table rows) |
| 1.4 | `.vscode/tasks.json` `runOn: folderOpen`                                                                                                       | **PASS**                           | no `.vscode/` directory in the tree                                                                                                                                                                                                                                                                 |
| 1.5 | `package.json` lifecycle hooks                                                                                                                 | **PASS**                           | `prepare` only (`svelte-kit sync`) — declared by design in the SvelteKit template, not an install-time payload hook; no `postinstall`/`preinstall`                                                                                                                                                  |
| 1.6 | `conftest.py` at the repository root                                                                                                           | **PASS**                           | absent                                                                                                                                                                                                                                                                                              |
| 1.7 | `node_modules` (gitignored) inspected for tampering markers                                                                                    | **PASS (informational)**           | the only "serde"/"web3"-adjacent string hits live inside third-party README files shipped in published tarballs (`mri`, `flatted`), not in any executed code path; the tree pins `deno.lock` and installs `--frozen`                                                                                |

## 2. Git forensics

| #   | Check                                                              | Verdict     | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --- | ------------------------------------------------------------------ | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2.1 | Commit authorship consistency                                      | **PASS**    | every recent commit authored and committed by `rezky_nightky <130107241+oxyzenQ@users.noreply.github.com>`; no third-party or bot authorship on `main`                                                                                                                                                                                                                                                                                                                                                                                                            |
| 2.2 | Author-date vs commit-date skew (the rewrite-with-old-dates trick) | **PASS**    | author and committer timestamps identical on every commit examined                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 2.3 | Force-push rewrite residue                                         | **PASS**    | local reflog shows only linear operations (clone → commits); `main-safety-oxyzenQ` ruleset denies non-fast-forward and deletions on `refs/heads/main`, bypass list empty                                                                                                                                                                                                                                                                                                                                                                                          |
| 2.4 | GPG signature verification (GitHub-side)                           | **PARTIAL** | `release v80.8.1 new era` (`92bb3d9`) and the weekly maintenance commits (`85383bd`) are **verified: valid**; the three `night-independent-1/5` agent commits are **unsigned** (reason: `unsigned`) — the sandbox carries no signing key; the owner's own commits stay signed. The honest gap: agent commits reach `main` without signatures. Recommendation (owner decision, not executed): enable ruleset "Require signed commits" only when the agent lane gains a real signing key, otherwise it would block the weekly automation that already proved itself |

## 3. Branch protection (the "God Mode" check) — read live via the REST API

Rulesets on `refs/heads/main`, both `enforcement: active`:

**`main-quality-oxyzenQ`** (id 28302746, updated 2026-12-07):

| Setting                                              | Live API value                                            | Verdict                                                                                 |
| ---------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Require a pull request before merging                | ON (`required_approving_review_count: 0`)                 | PASS                                                                                    |
| Require additional approval for unattributed changes | ON                                                        | PASS — the CoCompositor-shaped rule is live                                             |
| Required status check                                | `build.sh check-all -q` (any producer, integration 15368) | PASS — the full 18-step gate is the one merge key                                       |
| Allowed merge methods                                | merge, squash, rebase                                     | PASS — matches the owner's "hanya merge dan rebase" plus squash for the automation lane |
| **Bypass list**                                      | **`OrganizationAdmin` / bypass_mode: `always`**           | **FAIL against the owner's stated policy "bypass list is empty"**                       |

**`main-safety-oxyzenQ`** (id 28302799):

| Setting                                 | Live API value   | Verdict |
| --------------------------------------- | ---------------- | ------- |
| Block force pushes (`non_fast_forward`) | ON               | PASS    |
| Block branch deletions                  | ON               | PASS    |
| Bypass list                             | **empty** (`[]`) | PASS    |

**The one red finding of this audit**: the quality ruleset's bypass list is **not** empty — `OrganizationAdmin` may always bypass the PR and check requirements. The safety ruleset (the one that actually guards history integrity) carries no bypass at all, so the worst an admin-bypass can do is land an unreviewed commit that still rides the CI lane — it cannot rewrite or delete history. This is materially weaker exposure than the PolinRider force-push shape, but it is not what the owner believes is configured ("bypass list is empty"), and the Meta AI advice ("jangan pernah ngasih bypass permanen ke token apa pun / pastikan kosong melompong") names exactly this entry. It cannot be remediated from the agent side — ruleset writes need an org-admin token the agent does not hold — so it is recorded here as an **owner action item**: remove the `OrganizationAdmin` bypass entry from `main-quality-oxyzenQ` (Settings → Rules → Rulesets → main-quality-oxyzenQ → Bypass list → empty), accepting that the owner will personally face the PR requirement like everyone else (the stated intent: "semua orang kecuali gue itu wajib hadapi rules yang gue ciptakan tapi gue contoh mau bump versi langsung bisa ke branch main karena itu hak gue" — note that with the bypass removed, the direct-to-main privilege the owner wants for themselves also disappears; the two desires conflict and only the owner can pick).

Repository-level settings read live:

| Setting                  | Value                               | Note                                                                                                                                                                                                                            |
| ------------------------ | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `allow_auto_merge`       | **False**                           | the owner said "Allow auto-merge" was activated — the API says otherwise today                                                                                                                                                  |
| `delete_branch_on_merge` | False                               | the owner said "Automatically delete head branches" was activated — the API says otherwise today; the pr-ship lane deletes the merged branch itself (night-branch-hygiene-1), so behavior is covered by the workflow either way |
| Merge methods            | squash / merge / rebase all allowed | consistent with the ruleset                                                                                                                                                                                                     |
| Collaborators (direct)   | `oxyzenQ` only, admin               | single-admin repo, no other pushers                                                                                                                                                                                             |

Both API readings may trail the owner's GitHub UI session (UI changes can take effect without the PAT seeing them, or the toggles were flipped after this audit ran); they are recorded as observed at 2026-12-11 ~19:00 UTC and the owner should re-verify the two toggles in Settings → General.

## 4. Dependency & supply chain

| #   | Check                                                        | Verdict                    | Evidence                                                                                                                                                                                                   |
| --- | ------------------------------------------------------------ | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 4.1 | `deno.lock` committed and matching the tree                  | **PASS**                   | committed; `deno install --frozen` resolves; `audit:deps` + `audit:supply-chain` green in the 18-step gate                                                                                                 |
| 4.2 | `Cargo.lock` committed                                       | **PASS**                   | `engine/argon2id/Cargo.lock` committed, 31 crates, all RustCrypto-family or std                                                                                                                            |
| 4.3 | Untrusted-source dependencies (git URLs, unknown registries) | **PASS**                   | `deny.toml` `unknown-registry: deny`, `unknown-git: deny`; every direct dep exact-pinned (`=0.6.0` argon2, `=0.12.1` hmac, `=0.10.9` sha2, `=0.10.3` aes-gcm)                                              |
| 4.4 | serde family                                                 | **PASS — now mechanical**  | absent everywhere in tracked files; banned by `[[bans.deny]]` in `deny.toml` and by `scripts/gates/check-dep-bans.sh` over every tracked `Cargo.lock` (landed same day as this audit, night-independent-5) |
| 4.5 | Recently-added unpinned deps                                 | **PASS**                   | `grep` for floating requirements in `Cargo.toml`/`package.json`: none; npm side has an `overrides` policy for crypto deps                                                                                  |
| 4.6 | `MAINTENANCE_PAT` secret references                          | **PARTIAL — owner action** | the workflows still reference `secrets.MAINTENANCE_PAT` with `                                                                                                                                             |     | secrets.GITHUB_TOKEN` fallbacks (`maintenance.yml`commit job,`pr-ship.yml`ship steps). The secrets list API is not readable by this PAT (403), so whether the secret still exists could not be verified. The owner said the PAT was deleted from the repo — if so, every`secrets.MAINTENANCE_PAT |     | ...`expression silently falls back to`GITHUB_TOKEN`, which is the desired end state and works (the ` |     | `fallback was designed for exactly this). If the owner instead wants zero references, the expressions can be simplified to`github.token` — a deliberate owner call, not made by the agent, because both states work and the current shape documents the history |

## 5. Verdict

**The repository is clean of every PolinRider artifact class the campaign used.** No loaders, no padded payloads, no folderOpen tasks, no rogue lifecycle hooks, no unattributed code, no rewritten history, no untrusted dependency sources. History integrity is hard-locked (no force-push, no deletions, no bypass on the safety ruleset). The full CI gate (`build.sh check-all -q`, 18 steps) is the single merge key on `main`.

**Open owner action items** (cannot be executed by the agent — org-admin authority required):

1. Remove the `OrganizationAdmin` bypass entry from `main-quality-oxyzenQ` if the "bypass list is empty" posture is the intent (and accept the loss of the personal direct-to-main privilege, which conflicts with it).
2. Re-verify the "Allow auto-merge" and "Automatically delete head branches" toggles in Settings → General — the API read both as off at audit time.
3. Decide whether `secrets.MAINTENANCE_PAT` references should be simplified to `github.token` now that the PAT is gone (both shapes work; the fallback is already correct).

Re-verification commands (any machine with the repo):

```bash
# file anomaly sweep (all four classes)
bash /home/z/my-project/scripts/polinrider-sweep.sh   # or re-run the greps from section 1
# history integrity
git log --format='%H %an %ae %ai %ci' -5
# branch protection (needs a token with rulesets:read)
curl -s -H "Authorization: Bearer <TOKEN>" \
  https://api.github.com/repos/oxyzenQ-systems/zylaxium/rulesets | jq
# dependency bans (serde family)
bash scripts/gates/check-dep-bans.sh
```

<!-- BMI-DISCLAIMER -->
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
