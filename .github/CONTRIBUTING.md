<!--
  SPDX-FileCopyrightText: 2025-2027 rezky_nightky (oxyzenQ)
  SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial
-->

# Contributing to zylaxium

Thank you for considering a contribution. This guide covers how to set up, develop, test, and submit changes that preserve zylaxium's core promises: correct health math, local-first privacy, smooth mobile interaction, accessible UI, and a polished dark premium identity.

By participating in this project — issues, pull requests, reviews, or any official representation of it — you agree to uphold the [Code of Conduct](../CODE_OF_CONDUCT.md): the Boring-and-Serious engineering standards and the four-step enforcement ladder it defines.

## Contributor License Agreement

zylaxium is dual-licensed (AGPL-3.0-only + Commercial), so contributions
ride on the [Contributor License Agreement](../CLA.md): it grants the
Owner the right to relicense your Contribution — including into the
commercial lane — while you keep full copyright of your own work.
There is no separate document to sign: the DCO-style `Signed-off-by:`
line is the acceptance. Sign every commit with `git commit -s` (the
flag appends the line from your configured git identity), or comment
`I have read the CLA and I agree` on the pull request. A CI gate
enforces the acceptance on every pull request (the failing check
names the fix; CLA.md section 6 documents the exemptions). The full
terms and the acceptance options live in [CLA.md](../CLA.md).

## Table of Contents

- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Project Architecture](#project-architecture)
- [Internationalization Guidelines](#internationalization-guidelines)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Code Standards](#code-standards)
- [Questions](#questions)

---

## Getting Started

1. **Fork** the repository on GitHub.
2. **Clone** your fork locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/zylaxium.git
   cd zylaxium
   ```
3. **Install** dependencies using Deno:
   ```bash
   deno install --frozen
   ```
4. **Create** a branch for your work:
   ```bash
   git checkout -b feature/your-awesome-feature
   ```

## Development Workflow

All package commands use Deno for consistency with the committed lockfile.

```bash
# Start the local development server (with HMR)
deno task dev

# Run all tests
deno task test:run

# Fast test run (excludes crypto/history-io)
deno task test:fast

# Type-check Svelte and TypeScript
deno task check

# Lint your code
deno task lint

# Auto-format with Prettier
deno task format

# Check formatting without writing
deno task format:check

# Run the complete verification suite (required before pushing)
deno task verify
```

> [!IMPORTANT]
> Always run `deno task verify` before pushing. This gate runs `format:check` + four audits + `check` + `lint` + `test:deno-audit` + `test:run` + `build` and catches regressions that individual commands may miss.
>
> The build law is depth-strict: **a warning is a failure**. `deno task check` runs svelte-check with `--fail-on-warnings`, `deno task lint` runs eslint with `--max-warnings 0`, and the production build turns every bundler warning (including the 700 KB chunk cap) into a hard error. Clean output is the only passing output.

## Project Architecture

The codebase is organized around a clear separation of concerns:

```
src/lib/components/     # UI components — forms, modals, gauges, charts, sections
src/lib/components/form/       # Form sub-components (inputs, toggle, actions)
src/lib/components/encryption/ # Encryption modal sub-components
src/lib/components/page/       # Pager controls and gauge section
src/lib/utils/          # Core logic — BMI math, crypto, storage, scroll, share
src/lib/i18n/           # Locale engine + 4 translation dictionaries (en, id, ja, zh)
src/lib/stores/         # PWA install/update reactive state
src/lib/actions/        # Svelte actions (DOM portal)
src/lib/types/          # TypeScript type definitions
src/styles/             # 18-file modular CSS cascade (see below)
src/routes/             # SvelteKit pages and layouts
scripts/                # Maintenance scripts (zylaxium-update-version)
```

### CSS Cascade

Styles follow a strict import order in `+layout.svelte`. Each layer builds on the previous:

1. `tokens.css` — Design tokens (all CSS custom properties)
2. `base.css` — Resets, typography
3. `icons.css` — Icon sizing
4. `components.css` — Glassmorphism, button system, hero
5. `form.css` — Form layout, inputs, validation
6. `results.css` — Results card, share buttons
7. `data-cards.css` — Stat grid, TDEE, gauge
8. `layout.css` — Layout, footer
9. `responsive-base.css` — Shared responsive contracts and component focus contracts
10. `responsive-width.css` — Width breakpoints
11. `responsive-height.css` — Height breakpoints
12. `responsive-backdrop.css` — `backdrop-filter` feature fallbacks
13. `nav.css` — Pager navigation and bottom controls
14. `pager.css` — Pager shell and wallpaper theme backgrounds
15. `lang-switcher.css` — Language switcher panel
16. `animation.css` — Skeleton loading and micro-interactions
17. `responsive-mobile-perf.css` — Touch-device rendering and scroll performance overrides
18. `responsive-content.css` — Final responsive correction layer

See [Furthermore Docs](../docs/furthermore.md) for the full architecture diagram.

### Non-Negotiable Guardrails

- **BMI/TDEE/body-fat formulas:** Do not change calculation behavior without tests and a clear issue or PR rationale.
- **Share image export:** Preserve PNG-only, 1:1 square output unless the change explicitly targets share rendering.
- **Encrypted backups:** Do not change the encrypted backup envelope, KDF, cipher, or compatibility behavior casually.
- **Mobile scroll:** Treat scroll/touch/wheel changes as high-risk. Preserve vertical scroll inside long sections and intentional horizontal section swipes.
- **Visual identity:** Keep the dark premium zylaxium language intact. Avoid broad redesigns in maintenance PRs.
- **Dependencies:** Avoid new dependencies unless they remove substantial risk or complexity.

## Internationalization Guidelines

When adding or modifying user-facing text:

1. **Add keys to all 4 locales:** `en.ts`, `id.ts`, `ja.ts`, `zh.ts` — the English dictionary is the source of truth.
2. **Unit symbols are universal:** Use `kg`, `cm`, `lb`, `in`, `kcal` in compact numeric contexts across all languages. Never translate unit symbols.
3. **Translate human-readable labels:** Height, Weight, BMI Prime, Ideal Range, TDEE, activity levels, gender, status labels, and recommendations should be properly localized.
4. **Key naming:** Use dot-notation with domain prefixes (`form.`, `results.`, `share.`, `risk.`, `crypto.`, etc.).
5. **Interpolation:** Use `{param}` syntax for dynamic values (e.g., `'share.weight_line': 'Weight: {n} {unit}'`).

## Commit Guidelines

We use [Conventional Commits](https://www.conventionalcommits.org/) to automatically generate changelogs and maintain a clean history.

### Format

```
<type>(<scope>): <description>

[optional body]

Signed-off-by: Your Name <you@example.com>
```

The `Signed-off-by:` trailer is required on every commit (produce it
with `git commit -s`) — it is the DCO acceptance of the
[CLA](../CLA.md), and the CLA/DCO gate marks a pull request failing
until every commit carries it or the author comments the agreeing
words the CLA names.

The commit trailer law (RULES.md) rides the same message: **a tool
vendor's attribution line never rides a commit.** Human co-authors
and the owner's own `oQs-` agent family may co-author; a third-party
AI vendor identity (the vendor's agent name or address) never does.
The `commit-msg` gate
(`scripts/gates/check-commit-trailers.sh`) rejects the commit on the
spot, and the gate-keepers wholesale seat re-scans every commit of a
push — writing prose about a tool stays legal, carrying its
attribution trailer does not.

### Types

| Type       | Purpose                                    |
| ---------- | ------------------------------------------ |
| `feat`     | A new feature                              |
| `fix`      | A bug fix                                  |
| `docs`     | Documentation changes only                 |
| `style`    | Formatting, whitespace — no logic changes  |
| `refactor` | Code restructuring without behavior change |
| `perf`     | Performance improvement                    |
| `test`     | Adding or correcting tests                 |
| `chore`    | Maintenance, dependency updates, tooling   |

### Scopes

Common scopes include: `a11y`, `i18n`, `css`, `crypto`, `form`, `results`, `share`, `pwa`, `nav`, `build`.

### Examples

```
feat(share): add TDEE context caption to share card
fix(a11y): restore focus-visible ring on password inputs
docs(i18n): document unit symbol policy in contributing guide
perf(nav): disable backdrop-filter on low-tier devices
```

## Pull Request Process

Before opening a PR, complete this checklist:

1. **Verify:** `deno task verify` passes entirely (format:check + audits + check + lint + test:deno-audit + test:run + build).
2. **Rebase:** Your branch is up to date with the latest `main` branch.
3. **Documentation:** Architecture or usage changes are reflected in `docs/furthermore.md` or this file.
4. **i18n:** New user-facing strings exist in all 4 locale files.
5. **Description:** Your PR explains _why_ the change is needed, not just _what_ was changed.
6. **Issues:** Related issues are referenced (e.g., "Fixes #123").

### Suggested PR Verification Notes

Include the commands you ran and any manual checks that matter for the changed area:

| Change Area           | Manual QA to Mention                                               |
| --------------------- | ------------------------------------------------------------------ |
| BMI/results           | Metric and imperial calculation paths                              |
| History/import/export | Unencrypted import/export and encrypted import/export              |
| Mobile navigation     | Android Chrome/iOS Safari assumptions, slow scroll, diagonal swipe |
| PWA                   | Install prompt, update prompt, offline refresh                     |
| Share image           | PNG-only, 1:1 square output, readable social preview               |
| Accessibility         | Keyboard focus, modal escape/close, reduced motion                 |

### PR Title Format

Use the same conventional commit format:

```
feat(share): add body-fat percentage to share card
fix(css): resolve backdrop-filter regression on iOS Safari
```

## Code Standards

- **Type Safety First:** TypeScript strict mode is mandatory. Avoid `any` — use proper type definitions and generics.
- **Svelte 5 Runes:** Use `$state`, `$derived`, `$effect`, and `$props` where they fit. Do not introduce legacy Svelte 4 patterns into new code.
- **Styling:** Use existing CSS custom properties from `tokens.css`. Add new tokens only when a value is reused across files. Avoid inline styles and avoid `!important` unless the cascade genuinely requires it.
- **Accessibility:** Every interactive element must have an intentional keyboard-visible state. Prefer component-owned `:focus-visible` styles over broad global outlines. Use ARIA attributes (`aria-label`, `role`, `aria-modal`, etc.) for screen reader support and test keyboard navigation.
- **Performance:** Profile new animations on mobile. The three-tier system (high/medium/low) in `animation-config.ts` and touch-device CSS in `responsive-mobile-perf.css` must be respected.
- **Security:** Never log health data, backup payloads, passphrases, encryption keys, verifier plaintext, or decrypted import contents.
- **Clarity over Cleverness:** Write descriptive names, keep functions small and focused, and add comments for non-obvious logic.

## Questions

Open an [issue](https://github.com/oxyzenQ-systems/zylaxium/issues) for questions, feature proposals, or architectural discussions.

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
