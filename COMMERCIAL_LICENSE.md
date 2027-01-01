<!--
  SPDX-FileCopyrightText: 2025-2027 rezky_nightky (oxyzenQ)
  SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial
-->

# zylaxium Commercial License

**zylaxium** is dual-licensed:

- **AGPL-3.0-only** for open-source use (see [LICENSE](LICENSE)).
- **Commercial License** for proprietary and commercial use (this
  document).

If your use of zylaxium can satisfy the copyleft obligations of the
AGPL-3.0-only — including releasing your modifications, integrations,
and the corresponding source code to anyone you distribute to, and
offering it under the same license when you run it as a network
service (AGPL §13) — you do not need to pay anything. The GPL path is
complete, free, and first-class; it is not a trial. The Commercial
License exists for the uses the GPL cannot honestly cover: keeping
your modifications proprietary, embedding zylaxium in a closed
product, or redistributing it under different terms.

The ladder below is the **White-Label Focus** ladder: it is built
around one premium tier — the right to ship zylaxium's validated
local-first data chain inside your own product, under your own brand.

> This document is the authoritative pricing table and the authoritative
> grant text. Mirrors in `README.md` are informational only.

## 1. Who Needs a Commercial License

You need a Commercial License if any of the following describe your use:

- **Production use at a company** — running zylaxium (or a derivative)
  for commercial purposes, where the AGPL's copyleft obligations
  (open-sourcing your modifications and integrations) cannot or will
  not be met.
- **SaaS offerings** — providing a hosted service whose value depends
  on zylaxium, where you would otherwise be obligated to release your
  service's zylaxium-related source code under AGPL §13.
- **Internal business tools** — shipping zylaxium inside a closed
  internal tool, deployment, or image beyond what the AGPL permits
  without disclosure.
- **Redistribution under different terms** — distributing zylaxium (or
  a derivative) as part of a shipped product, under terms other than
  AGPL-3.0-only.
- **Any use that cannot meet AGPL-3.0 copyleft obligations** — when in
  doubt about whether your use complies, that doubt is the signal to
  either study [LICENSE](LICENSE) carefully or buy the license that
  removes the question.

## 2. Who Does NOT Need One

The following uses are fully covered by AGPL-3.0-only and cost nothing:

- **Personal use** — tracking your own health metrics on your own
  devices.
- **Hobby projects** — experiments, self-hosted instances, personal
  tools.
- **Non-commercial research** — academic study, measurement, and
  publication of results.
- **Education** — teaching, coursework, and learning.
- **Open-source contributions back to upstream** — forking, fixing,
  extending, and opening PRs against this repository. The
  [trademark policy](TRADEMARK.md) governs the Marks, not this
  license; contribution forks keep the name unchanged and are welcome
  without permission or payment.

## 3. Pricing

Prices are pegged to USD, payable through the owner's payment channel
(see [Payment](#7-payment) below). Tiers are self-declared by the buyer
in good faith — pick the tier that honestly matches your situation;
nobody audits you, but misrepresenting revenue to underpay is a breach
of the license terms.

| Tier                | Price                                       | Target                                                         |
| ------------------- | ------------------------------------------- | -------------------------------------------------------------- |
| Personal            | Free (AGPL-3.0)                             | Hobby, personal, open-source contributions                     |
| Professional        | $1,899/year                                 | Solo devs, freelancers, revenue < $100K/year, priority support |
| Business            | $2,199/year                                 | SMB, revenue $100K–$10M/year                                   |
| Enterprise Internal | $14,999/year                                | Enterprise >$10M/year, internal use only, NO redistribution    |
| White-Label / OEM   | $49,999/year OR $99,999 one-time + 20%/year | Embedding or reselling in a shipped product                    |

**Why zylaxium is priced like architecture, not an app.**
zylaxium is not a health calculator. It is a local-first ledger with
AES-256-GCM encryption, Argon2id key derivation, and signed exports —
the same compliance stack that enterprise health platforms charge
$60K–$400K/year to host. zylaxium delivers the security without the
server, which means the enterprise eliminates HIPAA/GDPR server
liability entirely. The white-label tier licenses the pattern: the
validated data chain, the encryption stack, the PWA offline shell, and
the gatekeeper that keeps it honest. That is not an app. That is
infrastructure.

### Why the entry tier is $1,899, not $99.

zylaxium is not a hobbyist app. It ships the frozen public audit
records under `docs/` covering architecture, privacy, and
infrastructure, a signed license certificate for every grant, and a
gatekeeper suite that keeps
every claim in this repository checkable. Its commercial buyer is a
professional whose local-first infrastructure value pays off the
Professional license in one shift, not a hobbyist whose commercial use
is small and personal — the Personal tier (Free, AGPL-3.0) already
covers hobby, learning, and open-source contributions completely. The
Professional tier ($1,899/year) is the entry point for commercial use,
carrying the same target the $99 Individual tier served (solo devs,
freelancers, revenue under $100K/year).

The anchor matches the owner's fleet standard: zelynic and zejtron both
open their commercial ladders at Professional $1,899/year. The $99
Individual tier is retired as of this revision.

The standing grandfather pattern covers the retirement: any
Individual-tier customer who bought before this revision is
grandfathered at $99 for the term they bought — no existing customer
pays more than they agreed to.

Notes:

- **Revenue thresholds** refer to your total annual revenue (company or
  individual, whichever applies), not your zylaxium-specific revenue.
- **Redistribution rights** are granted at the White-Label / OEM tier
  only. Trademark licensing is separate — see
  [TRADEMARK.md](TRADEMARK.md).
- No free tier above Personal is granted without explicit owner
  approval.

### Unauthorized Use

zylaxium's code is open to read, learn from, and build on — under
AGPL-3.0-only's honest terms, or under a paid Commercial License.
What is NOT open is taking it: stealing the code, forking it
illegally, stripping or ignoring the license, or shipping it
inside a closed-source commercial product — whether done by a
company or by an individual — without contacting the owner
(rezky_nightky / oxyzenQ,
[oxyzenQ@proton.me](mailto:oxyzenQ@proton.me)) and paying
for the license first. It is theft — not a gray area, not a
loophole, not a clever business move: the theft of one person's
years of work, a breach of AGPL-3.0-only and of this Commercial
License. If closed source is what you need, the commercial
tiers exist precisely for that; buy the one that matches your
use. If you cannot or will not pay, the AGPL path is complete and
free — open-source what you build. There is no third path that
leaves you clean.

## 4. What Each Tier Grants

Every paid tier grants the same underlying asset — the full zylaxium
source, the validated data chain, the crypto stack, the PWA shell, and
the gatekeeper — with these differences in legal scope:

| Tier                | Closed-source use | Redistribution                       | Seats     | Support          |
| ------------------- | ----------------- | ------------------------------------ | --------- | ---------------- |
| Personal            | No (AGPL applies) | AGPL terms only                      | Unlimited | Community        |
| Professional        | Yes               | None                                 | Up to 5   | Priority         |
| Business            | Yes               | None beyond your own workforce       | Up to 25  | Priority         |
| Enterprise Internal | Yes               | **None** — internal use only         | Unlimited | Priority + inbox |
| White-Label / OEM   | Yes               | Embed and resell in shipped products | Per grant | Priority + inbox |

- **Closed-source use** means your modifications and deployments are not
  required to carry the AGPL license while the grant is active —
  including operating zylaxium as a network service, which is the
  obligation AGPL §13 would otherwise impose.
- **Redistribution** means shipping the code (modified or unmodified) to
  third parties as part of a product. Enterprise Internal explicitly
  excludes it. The White-Label / OEM tier is the only tier that grants
  it, and it applies to the product named in your license certificate.
- **White-Label / OEM** ships under **your own brand**. The zylaxium
  name, logo, and Marks stay reserved per [TRADEMARK.md](TRADEMARK.md);
  using them in your product requires a separate written approval —
  a commercial source license and trademark permission are negotiated
  independently.
- Seat counting covers the humans writing or deploying the software, not
  its end users. End users of your deployed instance need no license.

## 5. Eligibility and Tier Boundaries

- Revenue is measured as the licensee's gross revenue (or total funding,
  for pre-revenue companies) in the most recent completed calendar year.
- Crossing a tier boundary takes effect at the next renewal — no
  mid-term clawback, no surprise invoices. Staying within your declared
  tier while exceeding its boundary breaches the grant.
- One licensee per grant. Reselling the license itself is not permitted
  in any tier; only the White-Label / OEM tier permits reselling the
  software embedded in a product.

## 6. Terms, Renewal, and the One-Time Option

- Annual tiers run for 12 months from the license certificate date and
  cover every release published during the active term.
- The **White-Label / OEM one-time option** is a perpetual grant to the
  release current at purchase, plus optional maintenance at 20% of the
  one-time fee per year for continued updates and support. Without
  maintenance the grant remains valid; it simply stops receiving new
  releases.
- Every paid tier is delivered with a signed license certificate naming
  the licensee, tier, term, and grant scope. That certificate is your
  proof of licensing.

## 7. Payment

Payment is USD-pegged and runs through the owner's payment channel:

- **Card payments:** the owner's Open Collective page —
  [opencollective.com/oxyzenQ-systems](https://opencollective.com/oxyzenQ-systems) — carries the USD tier
  price at purchase time for the Professional and Business tiers.
- **Enterprise Internal and White-Label / OEM:** invoiced under a signed
  agreement (bank transfer). Contact channels live in
  [TRADEMARK.md §6](TRADEMARK.md) and on the
  [GitHub repository](https://github.com/oxyzenQ-systems/zylaxium).
- **No cryptocurrency payments, and no published crypto address.** Any
  crypto address shown in older revisions of this project is retired and
  abandoned — the wallets were removed and no longer have an owner. Never
  send funds of any amount to any previously published address; funds sent
  there are lost and cannot be recovered by the owner. A cryptocurrency
  payment lane for a license exists only as a private arrangement made
  through the contact channels above (oxyzenQ@proton.me).
- A 14-day money-back window applies once per licensee on the first
  annual Professional or Business purchase, provided no redistribution
  has occurred.

## 8. Verification Process

1. **Send a licensing inquiry** to [oxyzenQ@proton.me](mailto:oxyzenQ@proton.me)
   (or open a GitHub issue in the project repository at
   [oxyzenQ-systems/zylaxium](https://github.com/oxyzenQ-systems/zylaxium/issues))
   naming your chosen tier and term.
2. **Pay** the USD-pegged amount through the channel agreed in the
   inquiry thread (Open Collective by default; crypto only by direct
   arrangement with the owner — never a published address).
3. **Reply to the inquiry thread** with the payment reference (the
   Open Collective receipt, or the transfer reference of an arranged
   channel).
4. **Owner verifies the payment** — amount, reference, and tier.
5. **Signed license certificate issued within 48 hours** of
   verification, sent to your inquiry email.

The certificate names the licensee, the tier, the term, and the grant
scope. Keep it; it is the proof of your commercial rights.

## 9. Warranty and Liability

zylaxium is licensed **"AS IS"**, without warranty of any kind,
express or implied — the same position as the AGPL grant, and a
deliberate one for a product whose entire architecture is that your
health data never leaves your device to begin with. To the maximum
extent permitted by law, the owner's total liability under any
commercial grant is capped at the fees paid in the trailing twelve
months. Nothing in this document warrants medical accuracy; BMI, TDEE,
and body-fat outputs are screening metrics, not diagnoses.

## 10. Relationship to the AGPL License

Nothing here changes the AGPL-3.0-only offer. If you can comply with
the AGPL — including its §13 network-service source requirement — you
never need to pay for anything. The commercial tiers exist for the
cases where you cannot, or where you need redistribution rights the
AGPL does not need to grant. Where this document and the AGPL appear to
conflict for a paid licensee, the signed license certificate and this
document control for the duration of the term.

## 11. Contact

- **Licensing email**: [oxyzenQ@proton.me](mailto:oxyzenQ@proton.me)
- **GitHub**: [@oxyzenQ-systems](https://github.com/oxyzenQ-systems)

For trademark matters, see [TRADEMARK.md](TRADEMARK.md) — commercial
licensing and trademark licensing are separate.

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
