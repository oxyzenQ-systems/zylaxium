# Changelog

All notable changes to **zylaxium (zbmi)** are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
principles, adapted to the project's `feat / fix / chore / docs / refactor /
style` commit conventions. Versions are synchronized from `package.json` via
`scripts/dev/version-to.sh`: every bump records the bare version in the
`## [Released]` ledger below, newest first - one write, the zyntralium shape.
This file is the human ledger of record, not the app's data source: the
floating changelog the app serves reads the git truth itself (the last ten
`v*` tag ranges plus the current-version lead section, `vite.config.ts`). No
release section is spliced, no Unreleased bullet migrates, no history is
recomposed into the file. `## [Unreleased]` at the bottom is the hand-written
draft area. Release tags follow `v<major>.<minor>.<patch>` (a `-<suffix>`
marks a pre-release) and match `package.json` exactly.

For the full architectural context behind any release, see
[`docs/furthermore.md`](docs/furthermore.md). For dormant-maintenance
guidance, see [`DORMANT.md`](DORMANT.md).

---

## [Released]

v80.10.1
v80.10.0
v80.10.0-rc.1
v80.9.5
v80.9.4
v80.9.3
v80.9.2
v80.9.1
v80.9.0
v80.9.0-rc.1
v80.8.5
v80.8.4
v80.8.3
v80.8.2
v80.8.1
v80.8.0
v80.8.0-rc.1
v80.7.3
v80.7.2
v80.7.1
v80.7.0
v80.7.0-dragon.1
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

## History

The one-write ledger above is the whole living record: the `v*` tag era, one
bare line per release, newest first (`v80.7.0-dragon.1` joins by hand in this
rewrite - the splice-era backfill had skipped its tag). Everything richer is
frozen in git history, verbatim, nothing rewritten:

- The splice-era per-release sections - `[80.9.5]` down to
  `[80.0.0-night.1]`, release bullets with their short digests and the GPG
  verification chatter - left the file in this rewrite (night-cybermaster-3).
  Read them with `git log --follow -- CHANGELOG.md`.
- The pre-`v*`-tag era - the eight `[21.x.0]` sections that carried the
  historic `Stellar-v21.0` through `Stellar-v21.7` tags - left with them.
  Those versions never rode `package.json`; the ledger's version contract
  starts at the `v*` tags.
- The maintenance-policy prose that closed the splice file moved out with
  the sections - the workflows' own files and `DORMANT.md` carry the living
  guidance.

## [Unreleased]
