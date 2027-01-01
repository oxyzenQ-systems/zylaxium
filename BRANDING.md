<!--
  SPDX-FileCopyrightText: 2025-2027 rezky_nightky (oxyzenQ)
  SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial
-->

# zylaxium Brand Guidelines

This document defines the visual identity and communication standards for the zylaxium project. It ensures consistent branding across all touchpoints — from the GitHub repository to the application UI and documentation.

---

## 1. Brand Identity

**zylaxium** is a serious, privacy-first health metrics application built for local-first measurement and long-term tracking. The brand reflects:

- **Privacy** — local-first data, encrypted backups, zero-knowledge architecture
- **Precision** — accurate calculations (BMI, TDEE, body-fat), strict unit handling
- **Accessibility** — keyboard-visible focus, ARIA patterns, multilingual support
- **Premium Utility** — professional identity, dark-mode first, cinematic but functional UI

The brand sits at the intersection of **health technology** and **personal privacy**.

> **The rebrand record (night-new-era-1, 2026-12-06).** The project was
> previously released under the owner's retired two-word mark; the estate
> rebranded to zylaxium (zbmi) in one atomic change: every living
> surface, the provenance depth matrix (regenerated and re-signed under
> the rotated publisher key), the engine crate (renamed with a
> byte-identical rebuilt artifact), the release artifact names, the CI
> guard family, the deployment host, and this law. The retired name
> survives only in the places 2.3 records — and nowhere else. The
> authorship provenance record for the mark ships as
> [BRAND_ORIGIN.md](BRAND_ORIGIN.md) with its OpenTimestamps receipt.

---

## 2. Name Usage

### 2.1. Correct forms

| Context                                 | Format                                                                      |
| --------------------------------------- | --------------------------------------------------------------------------- |
| Running text / prose                    | zylaxium                                                                    |
| Titles / headings                       | zylaxium                                                                    |
| The welcome header (the hero)           | zylaxium (zbmi)                                                             |
| Short surfaces (PWA short name, host)   | `zbmi`                                                                      |
| Code / Repo                             | `zylaxium` (the repository slug, `oxyzenQ-systems/zylaxium`)                |
| Identifiers (package name, files, URLs) | `zylaxium` (lowercase slug)                                                 |
| CamelCase identifiers                   | `getZylaxiumVersionLabel` — the capitalised form only inside a longer token |
| Caps identifiers / gate banners         | `ZYLAXIUM_SIGNATURE` and the scripts/ gate banner titles                    |

### 2.2. Incorrect forms

- ~~Zylaxium~~ standing alone in prose (the prose form is lowercase)
- ~~ZBMI~~ (the short mark is lowercase)
- ~~zYlaxium~~ (random casing)

Enforcement: `scripts/gates/check-name-case.py` scans every tracked file
and path - nothing excluded - and fails on any casing outside the legal
families (2.1) and on every retired-name occurrence outside the classes
2.3 records. The incorrect forms above are quotable only inside
~~strikethrough~~ quoting, which is exactly how this section records
them.

### 2.3. What the retired name may touch

The retired two-word name is banned from every living file. Exactly
three classes stay legal, each a record or a contract, not a brand
surface:

1. **The protocol anchors** - the byte-stable data-format constants the
   installed base depends on. Renaming one would break the installed
   ledgers, sealed witnesses, or passphrase verifiers:
   - the ledger genesis seed (`bmi-stellar-ledger-v4-genesis`,
     `src/lib/utils/ledger-chain.ts`);
   - the witness HKDF info (`bmi-stellar-witness-mac-v1`,
     `src/lib/utils/witness-key.ts`);
   - the at-rest verifier plaintext (`BMI_STELLAR_VERIFIER_V1`,
     `src/lib/utils/crypto.ts`).
2. **The historical corpora** - the frozen release ledger
   (`CHANGELOG.md`, old sections verbatim), the dated audit records
   (`docs/AUDIT-*`, `docs/audit-*`), the IP evidence trail
   (`IP-EVIDENCE/`), and the asset production log (`assets/tools.md`).
3. **The historical task identifiers** - the `night-*-` worklog
   lineage. A task id is a record of when and by whom a change was
   made, not a brand surface.

The single word "bmi" - the metric acronym - is not a brand surface
and is not policed: the app calculates BMI. The repository slug rides
`github.com/oxyzenQ-systems/zylaxium` after the owner's move to the
organization; the retired personal host URL redirects there.

### 2.4. The architecture and engine name

The architecture and engine name is **oQs-ZADC** — **Zenlysium
Adaptive Dynamic Curiosity** — the estate's one family name over the
named surfaces of the same lineage (night-cybermaster-1 unified the
family under the one brand): **the oQs-ZADC architecture** (the
validated-ledger data chain: one hardened guard, one classification
source, one storage abstraction, the encrypted export, the
gatekeeper audit) and **the oQs-ZADC engine** (the data chain as the
product's engine — "the engine is the data chain, not the UI",
[docs/INNOVATIONS.md](docs/INNOVATIONS.md); its wasm KDF core is the
engine's custody seat). The brand spelling is exact in every context
— prose, titles, headings, comments: `oQs-ZADC`, lowercase `o`,
capital `Qs`, one hyphen, capital `ZADC` — and the surface word
after it is lowercase in running prose ("the oQs-ZADC engine
validates..."), exactly like the README tagline carries it
("oQs-ZADC keeps every record inside the den").

The retired dragon persona — ~~the cosmic dragon~~ in the README
tagline, the ~~Cosmic Dragon~~ gatekeeper banner — is retired under
the same law as section 2.3's mark: banned from every living
surface, legal only in the historical corpora, inside the `night-*`
task-identifier lineage, and as released version-string data (the
`-dragon.1` prerelease suffixes are tag names, not brand surfaces).
The `dragon hunt` audit term is the frozen audits' own vocabulary
and stays as their record. Enforcement:
`scripts/gates/check-name-case.py` carries the exact-spelling seat
and the retired-persona wall.

---

## 3. Logo

### 3.1. Logo file

The official logo is located at [`assets/zbmi-original-logo-2026.png`](assets/zbmi-original-logo-2026.png) at the repository root — the same layout and naming pattern the sibling zelynic project uses (`zelynic-original-logo-2026.png`). The web-facing derivatives sized for the PWA (128, 180, 192, 216, 256, 512, 512-maskable, 1024) live in `static/assets/`; the full-resolution master is kept out of the deployed client so it does not enter the service-worker precache. Every brand image, including the master, carries a BLAKE3 digest in `assets/signature.b3sum` enforced by the signature-assets gate.

The asset FILE names split by role since the 2026-12-15 rename: the
master plate carries the estate short name (`zbmi-original-logo-2026.png`
— the same alignment the sibling zelynic master shows, its bytes proven
unchanged against the recorded BLAKE3 digest at rename time), while the
web-facing derivative filenames keep the `bmi-` prefix by design: the
derivatives are frozen artwork (sections 3.2 and 8), their filenames are
part of the frozen lineage, and the single word `bmi` is not the brand
(2.3). The demo screenshots carry the `demo-zylaxium-*.png` names
adopted with the rebrand; the master plate and the PWA derivatives keep
their original
bytes, while the five demo captures are refreshed periodically from
the running client and their rows in `assets/signature-assets.md`
move in the same commit as the new bytes.

### 3.2. Usage rules

- **Clear space**: maintain padding equal to at least 20% of the logo height on all sides
- **Background**: designed for dark backgrounds (`#0A0E1A`); avoid placing on light-colored surfaces without a dark container
- **Aspect ratio**: always preserve the original aspect ratio — do not stretch or distort

---

## 4. Color Palette

The zylaxium palette is a professional, dark-themed system with vibrant accents.

### 4.1. Primary colors

| Role           | Color         | Hex       | Usage                                                         |
| -------------- | ------------- | --------- | ------------------------------------------------------------- |
| Background     | Cosmic Deep   | `#0A0E1A` | The fallback background beneath the wallpaper layer           |
| Surface        | Deep Void     | `#120420` | The brand-hue near-black under card, gradient, and nav layers |
| Text Primary   | White         | `#FFFFFF` | Headings, primary text                                        |
| Text Secondary | Cosmic Silver | `#D6CCFF` | Subtext, labels                                               |
| Text Muted     | Slate 400     | `#94A3B8` | Muted description text                                        |

### 4.2. Accent colors

| Role           | Color        | Hex       | Usage                              |
| -------------- | ------------ | --------- | ---------------------------------- |
| Primary Accent | Brand Purple | `#A855F7` | Buttons, links, primary highlights |
| Light Tier     | Purple Tint  | `#C084FC` | Glow accents, gauge highlights     |

> The accent hex values are the actual values used in `src/styles/tokens.css`: every purple family converges on the owner's brand purple `#A855F7` (the violet/purple/neon ladders are alpha steps of it, `rgba(168,85,247,…)`, and the light tiers `#C084FC`/`#E9D5FF` are its tints) — no other purple hue is allowed. This is the same purple the README support badge carries (`labelColor=111827`, flat-square). The Indigo `#6366F1` / Violet `#8B5CF6` accent values recorded in older revisions were removed with the rebrand and no longer exist anywhere in the source tree.

> The premium white token was renamed with the rebrand:
> `--zylaxium-white` (it previously carried the retired design word).
> Same value, same role — `#FFFFFF` through `var(--zylaxium-white)`.

---

## 5. Typography

### 5.1. Primary fonts

- **Body/Headings**: `Inter` (Variable)
- **Data/Code**: `JetBrains Mono` (Variable)

---

## 6. Tone of Voice

zylaxium's communication should be technically precise, respectful of privacy, and professional.

- **Direct and technical** — describe metrics accurately.
- **Privacy-focused** — emphasize local-first and encryption.
- **Helpful, not medical** — provide guidance while maintaining the boundary of a software tool, not a doctor.

---

## 7. Third-party Usage

External projects or articles referencing zylaxium should:

- Use the correct project name: zylaxium
- Link to the official repository: <https://github.com/oxyzenQ-systems/zylaxium>
- Use the official logo without modification

---

## 8. Master identity governance (LTS, frozen)

The owner's Master Logo & Asset Governance applies to this repository with
the standard **immutable master · production-peak · LTS**:

- **Immutability.** The selected master at
  [`assets/zbmi-original-logo-2026.png`](assets/zbmi-original-logo-2026.png)
  is permanently frozen for the lifetime of the project — no redesign,
  regeneration, replacement, or reinterpretation except the owner's own
  pick, which is the one act the freeze exists to gate. The freeze has
  fired once: on 2026-12-31, before the LTS release, the owner picked
  the current plate (night-cybermaster-2); the z-final artwork it
  supersedes is archived byte-exact under
  [`IP-EVIDENCE/01-design-iterations/night-z-final/`](IP-EVIDENCE/01-design-iterations/night-z-final/)
  and the freeze continues over the new selected master. Only technically
  necessary asset conversions are permitted, and every exported asset must
  preserve the original visual identity. Implementation changes; identity
  changes only by owner pick. The night-new-era-1 rebrand changed the name the estate
  ships under, not the frozen artwork.
- **Platform adaptation.** The web/PWA surface ships the eight signed
  derivatives in `static/assets/` (section 3.1); no decorative branding
  enters runtime or data-path code.
- **Archival continuity.** Superseded artwork is preserved byte-exact,
  never destroyed, with original filenames kept: zylaxium implements the
  governance archive and provenance policies as the consolidated
  [`IP-EVIDENCE/`](IP-EVIDENCE/timeline.md) trail (00-original-master,
  01-design-iterations, 02-selected-master, 03-human-design-contributions,
  04-prompts-and-decisions, 05-source-files, `timeline.md`, `manifests/`
  with its three hash lanes) instead of duplicating the same bytes in a
  second archive tree. Only the officially selected master stays in the
  active master directory (`assets/`).
- **Provenance — time is proof.** The evidence trail records the lineage
  and every decision with verified digests; integrity is locked by three
  hash lanes under `IP-EVIDENCE/manifests/` (BLAKE3, SHA-512,
  SHAKE256-512 — the owner's Evidence Hash Standard, with SHA-256 kept
  only as an optional compatibility digest): re-verify from the
  repository root with `sha512sum -c IP-EVIDENCE/manifests/SHA512SUMS.txt`
  and `b3sum -c IP-EVIDENCE/manifests/BLAKE3SUMS.txt`. The
  BLAKE3 supply-chain lock on the active brand surface remains the law of
  section 3.1 (`assets/signature.b3sum`, enforced by the signature-assets
  gate). The runtime provenance layer (the depth matrix) was regenerated
  and re-signed under the rotated publisher key with the rebrand — the
  gate pin records that rotation as a visible, auditable diff.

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
