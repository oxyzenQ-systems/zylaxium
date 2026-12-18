<!--
  SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
  SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial
-->

# zylaxium Trademark Policy

This document governs the use of the **zylaxium** and **zbmi** names, logo, and associated branding assets. It supplements, but does not replace, the AGPL-3.0-only License (the open-source seat of the dual **AGPL-3.0-only OR LicenseRef-Commercial** license, see [COMMERCIAL_LICENSE.md](COMMERCIAL_LICENSE.md)) that covers the source code.

> **Policy version 1.0** (2026-12-16) — the first versioned revision
> of this policy. Each revision carries its date and a change note
> here; the repository's git history is the revision record, and the
> version in force for a given use is the version published at the
> time of that use. Earlier, unversioned revisions are recorded in
> git history.

Commercial licensing is separate from trademark licensing. A commercial
source license (see [COMMERCIAL_LICENSE.md](COMMERCIAL_LICENSE.md)) does
not grant rights to the Marks, and trademark permission does not grant a
source license — the two are negotiated independently.

> **TL;DR** — Forking falls into two categories. **Contribution forks** (bug
> fixes, features, PRs back to upstream) are allowed without permission and
> may keep the "zylaxium" and "zbmi" names and branding unchanged.
> **Non-contribution forks** (rebrand, relaunch, derivative product,
> commercial offering) must be discussed with the owner first and MUST
> rename away from "zylaxium", "zbmi", and the owner's retired two-word
> mark.

---

## 1. Trademark Ownership

The names **"zylaxium"** and **"zbmi"** and all associated logos, icons, artwork, and visual identifiers (collectively, the **"Marks"**) are trademarks of the project creator (`rezky_nightky (oxyzenQ)`). These Marks are **not** covered by the AGPL-3.0-only License granted to the source code and are reserved by the owner in full.

The zylaxium logo was created through AI-assisted generation under the direct, original creative direction and specific prompting of the owner, recorded in the IP evidence trail ([IP-EVIDENCE](IP-EVIDENCE/timeline.md)). It is claimed and used exclusively as the brand identity (Trademark) of this project.

This project is NOT for sale. Source-code theft, rebranding, or re-distribution under a different license without the express written consent of rezky_nightky (oxyzenQ) is strictly prohibited.

Use of the Marks is permitted only as described in this policy. All other uses require prior written consent.

### 1.1. Name continuity (the 2026 rebrand)

The estate previously shipped under the owner's retired two-word mark;
on 2026-12-06 the project rebranded to zylaxium (zbmi) in one atomic,
fully documented change (BRANDING.md §1 and §2.3 record the boundary).
The same owner holds both names. The retired name remains a mark of the
owner, reserved for the historical releases and the frozen records that
name them — nobody else may adopt it for a derivative, a mirror, or a
"continuation" of this project either.

---

## 2. Permitted Uses (No Approval Required)

The following uses are allowed without seeking explicit permission:

### 2.1. Attribution

You may use the zylaxium name and logo in a purely **attributive** manner to accurately identify the origin of the unmodified software. Examples:

- Crediting zylaxium in a "powered by" or "built with" section of your documentation or website.
- Referencing the original project by name in articles, reviews, or academic papers.
- Including the original name in source file headers as required by the AGPL-3.0-only License attribution clause.

### 2.2. Non-commercial redistribution of unmodified copies

Distributing **unmodified** copies of the zylaxium source code (including the original name, logo, and README) is permitted under the AGPL-3.0-only License, provided that the license and copyright notices are preserved.

### 2.3. Contribution forks (the cosmostrix lineage)

Forking the source code under the terms of AGPL-3.0-only for the purpose
of contributing back to zylaxium (bug fixes, features, PRs) is allowed
without permission. Contribution forks may keep the zylaxium and zbmi
names, logo, and branding unchanged — no rename or rebrand required — as
long as the fork is clearly labeled as a contribution fork (e.g. the
fork description says "WIP: <feature> for zylaxium upstream") and the
owner is notified via a GitHub Issue or PR. "Unchanged" is mechanically
checkable, not a matter of opinion: the asset bytes carry three evidence
checksums (BLAKE3, SHA-512, SHAKE256) in `assets/signature-assets.md`,
and one `b3sum -c assets/signature.b3sum` run names a swapped or
re-encoded logo. The full contract lives in §4a.

### 2.4. Community and educational use

Using the name in community discussions, issue trackers, forums, educational materials, or presentations about the project is always welcome.

---

## 3. Uses That Require Approval

You **must** obtain prior written permission before using the Marks in any of the following ways:

### 3.1. Forks and derivatives that are NOT contributions

Forks intended for any purpose other than upstream contribution — rebrand,
relaunch, derivative product, commercial offering, or redistribution under
a different identity — require owner discussion BEFORE public release (see
§4b). These forks may **not** use the zylaxium or zbmi names or Marks to
identify or market the derivative. This includes but is not limited to:

- Distributing a modified build under the name "zylaxium" or a confusingly similar name (e.g., "zylaxium Pro", "zylaxium Plus", "zylaxiumX", "zbmi Pro").
- Using the zylaxium logo or artwork on packaging, websites, or promotional materials for a derivative product.
- Presenting a fork as the "continuation", "successor", or new era of this project, under either the current Marks or the owner's retired two-word mark.

### 3.2. Commercial use

Using the zylaxium or zbmi names or Marks in any commercial context — including product names, company names, service names, domain names, social media handles, or advertising — requires prior written approval.

### 3.3. Merchandise

Producing or selling merchandise (t-shirts, stickers, mugs, etc.) that features the zylaxium name or artwork requires prior written approval.

---

## 4. Forks & Derivatives

There are two fork categories with different rules (the cosmostrix
fork-policy lineage — same owner, same two doors):

### 4a. Contribution Forks (allowed without permission)

Forks whose sole purpose is to contribute back to the upstream zylaxium
repository via Pull Requests. These forks:

- MAY keep the zylaxium and zbmi names, logo, and branding unchanged.
- MUST be clearly labeled as a contribution fork in the fork
  description (e.g. "WIP: fix for the history chain head edge case").
- MUST NOT be published or distributed as a standalone product.
- MUST be offered back to the upstream via a PR or Issue before any
  external distribution.

No rename, no rebrand, no permission needed — just open a PR.

### 4b. Non-Contribution Forks (require owner discussion)

Forks intended for any purpose other than upstream contribution —
rebrand, relaunch, derivative product, commercial offering, or
redistribution under a different identity. These forks:

- MUST be discussed with the owner (rezky_nightky / oxyzenQ) BEFORE
  public release. Open a GitHub Issue or contact via the repository.
- MUST use a different project name (not "zylaxium", not "zbmi", and
  not a confusingly similar name — "zylaxium Pro", "zylaxium Plus",
  "zylaxiumX", "zbmi Pro" included, and not the owner's retired
  two-word mark either).
- MUST use different branding (logo, color scheme, artwork).
- MUST preserve the AGPL-3.0-only license and copyright notice.
- MUST clearly state that the fork is derived from zylaxium but is
  NOT zylaxium and is NOT endorsed by the owner.

A suggested attribution format:

```
This project is a fork of zylaxium by rezky_nightky (oxyzenQ).
Original repository: https://github.com/oxyzenQ-systems/zylaxium
```

The owner reserves the right to decline non-contribution forks that
would compete with, dilute, or confuse the zylaxium brand.

---

## 5. Enforcement

The goal of this policy is to **prevent confusion**, not to restrict the open source community. The project creator reserves the right to:

- Request that a fork or derivative stop using the zylaxium Marks.
- Require a renamed fork to update its branding if it causes user confusion or misattribution.
- File takedown requests (DMCA or platform-equivalent) against distributions that ship the Marks without permission.
- Pursue legal action to protect the intellectual property where a request goes unheeded.

Enforcement begins with a polite request before any formal action — but the teeth behind the request are real, and unauthorized use of the Marks may result in takedown requests and legal action.

---

## 6. Contact

For trademark inquiries, permission requests, or clarifications, please open an issue on the [GitHub repository](https://github.com/oxyzenQ-systems/zylaxium) or contact the project creator at [oxyzenQ@proton.me](mailto:oxyzenQ@proton.me).

---

_This policy is versioned: each revision carries a date and a change note at the top, the repository's git history is the revision record, and the version in force for a given use is the version published at the time of that use. The most current version is always available in the repository root._

---

© 2025-2026 rezky_nightky (oxyzenQ). All rights reserved.
zylaxium, zbmi, and the zylaxium logo are trademarks of rezky_nightky (oxyzenQ).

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
