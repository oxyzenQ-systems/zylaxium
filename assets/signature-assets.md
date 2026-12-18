<!--
  SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
  SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial
-->

# asset signature checksums

Three-lane evidence checksums for every image under `assets/`,
`static/assets/`, and `static/images/` — the authenticity record for
LTS usage. BLAKE3 is the fast primary lane, SHA-512 the classical
independent lane, and SHAKE256 (NIST SHA-3 XOF, fixed 64-byte output)
the algorithm-diversity lane: three hash families, one signed set, so
no single digest or toolchain revision stands between an asset and its
proof. The set covers the five demo captures, the 1254x1254 logo
master plate, the eight PWA logo derivatives the manifest and the
service worker ship, and the four web images the client serves. A logo
that does not reproduce its digests here is a fake, a duplicate, or a
silent re-encode, and none of those ships: the digests are the one
command any release, mirror, or fork page can run before trusting an
image file.

The BLAKE3 digests were computed with `b3sum 1.8.7` (the BLAKE3 team's
canonical CLI) and cross-verified against an independent BLAKE3
implementation before landing; the CLI binary itself was proven against
the published BLAKE3 known-answer vectors (the empty string and `abc`
digests) because the 1.8.7 release ships no checksum asset of its own.
The SHA-512 and SHAKE256 lanes joined as the night-master-hardening-1
evidence standard (2026-12-16), generated over the identical tracked
bytes as the BLAKE3 lane — one signed set, three sidecars. The
machine-readable sidecars are
[signature.b3sum](signature.b3sum),
[signature.sha512sum](signature.sha512sum), and
[signature.shake256](signature.shake256), kept in `digest  path`
format so the checks below are the whole protocol.

## verify

From the repository root. Lane one needs b3sum on PATH (the CI
wholesale seat installs it; otherwise `cargo install b3sum --locked`);
lane two needs only GNU coreutils; lane three needs any Python 3,
because openssl's `-shake256` default output length varies by version
and distro while `hashlib.shake_256(...).hexdigest(64)` is fixed and
consistent:

```bash
b3sum -c assets/signature.b3sum
sha512sum -c assets/signature.sha512sum

while read -r expected path; do
    computed=$(python3 -c "import hashlib,sys; \
print(hashlib.shake_256(open(sys.argv[1],'rb').read()).hexdigest(64))" "$path")
    [ "$computed" = "$expected" ] && echo "$path: OK" || echo "$path: FAILED"
done < assets/signature.shake256
```

Every line prints OK, or the lane exits non-zero (lanes one and two)
or prints FAILED (lane three) naming the file that failed or went
missing — treat any such verdict as a fake or corrupted asset and do
not ship it. One lane disagreeing with the others is itself a
finding: regenerate nothing until the cause is named in a commit.

The wholesale gate runs this protocol automatically:
`scripts/gates/check-signature-assets.sh`, wired as the gate-keepers
signature-assets section, executes all three lanes on every push,
holds the set contract (three sidecars, one identical path set, the
extend inventory), and sweeps magic bytes so an image in a format the
extend pattern does not name fails by name. The b3sum lane skips with
a warning on a minimal machine without the tool; the CI wholesale seat
installs the pinned version and enforces the lane there.

## signed set

| file                                            | bytes   | blake3                                                             |
| ----------------------------------------------- | ------- | ------------------------------------------------------------------ |
| assets/zbmi-original-logo-2026.png              | 1203437 | `ba271d4e9b84915a1831072d8a0b29b3e79c92020ab2dcde935990b300064517` |
| assets/demo-zylaxium-gauge-active.png           | 234260  | `dcf325c0218b60b0c48fe4f2db137c49eea55271540a68cca6b1bb87831840be` |
| assets/demo-zylaxium-gauge.png                  | 239965  | `3247dc6e9a18f3ff27323b4c41ef57e5eaed2ac4d0da88eee910ac022f581110` |
| assets/demo-zylaxium-home-page.png              | 231643  | `9980d8a2ba53dcb9e6db79843b9e7ee1f71cab0e2fa1017b9e93e141aa239948` |
| assets/demo-zylaxium-results.png                | 291458  | `ff8c6d9d545bd492218b6e89f6d679fa845bf2079724fbab23e0cdf16c220713` |
| assets/demo-zylaxium-snapshot.png               | 263979  | `81f510981015a163a99aa46378abd8f805baecacb99240743856cda8caba5cad` |
| static/assets/bmi-logo-masters-1024.png         | 875871  | `1f44c76b5384b50216d0120e06301cf12b8110c78d6751ce281dbd23933b42f5` |
| static/assets/bmi-logo-masters-128.png          | 17388   | `351f732f29fd982dabd9a3d0c3d08a8d6f997ec6888927ce1bf7106e311b56f7` |
| static/assets/bmi-logo-masters-180.png          | 32726   | `11df76c8b995b7a0ff5a8f25d2a62dcefb72b8612429b14799ec6ca313a1809a` |
| static/assets/bmi-logo-masters-192.png          | 37120   | `f73af59c2c31ef63441874e8429f1ba925a4679394aefce5a884690960340863` |
| static/assets/bmi-logo-masters-216.png          | 46588   | `a80d4a2f1349ce6923941b5b04d403445b587b6b32c8ca4936319da4a771360c` |
| static/assets/bmi-logo-masters-256.png          | 64647   | `899a37c5ce36effe81db62b77cb04b33e9fd1acec442298cec7aedb7bfe6ef06` |
| static/assets/bmi-logo-masters-512-maskable.png | 136562  | `58c5c8a68392b9e2b32d7d003af6344871c295674c53acba1611f9563a968a62` |
| static/assets/bmi-logo-masters-512.png          | 252687  | `48839d86128a0ce46fa20d728c167d6b5c1b9067d2dfbe1c4524ab48b476e16e` |
| static/images/blackhole.webp                    | 153758  | `c51255529083bea7237fa118c0e312ad2d999ae4c0f593d00c698ade8b031282` |
| static/images/oxyzenQ-frontier-lite.webp        | 23442   | `3ab3b28051571e64a8e1387aecc3b7d904551bb64d5d2aa73358ee3709ce426b` |
| static/images/spaceshipx.webp                   | 175544  | `4c36bf147aa5765c1da3176bc3f549355403ca91bec74cd2e5b4e28b76e8887b` |
| static/images/telescopic-cosmic.webp            | 234142  | `4fefb2c5c0d370f76e64e66aaa4d91eb015e0ae7697c68e8597553b81c0ee5ac` |

The scope is the whole brand surface, not only the root `assets/`
directory: the web-facing PWA derivatives live in `static/assets/` and
the shipped web images live in `static/images/`, and a substituted icon
or background ships to every installed client exactly like a
substituted demo capture would. The master plate itself lives at the
repository root, `assets/zbmi-original-logo-2026.png`, beside its
signature manifest — the same layout and naming pattern the sibling
zelynic project uses (`zelynic-original-logo-2026.png`) — kept out of
the deployed client on purpose because the service worker precaches
`static/` only (see BRANDING 3.1). This documentation and the sidecar
set stay outside the signed set by construction: a manifest can never
cover itself.

## the logo's detached signature (assets/zbmi-original-logo-2026.png.asc)

The master logo carries a detached OpenPGP signature that the signed
set does not and cannot own: a signature over the logo is evidence
ABOUT the PNG, not an image or a trust anchor, and the manifest pins
file bytes, not OpenPGP armor (the gate scans image extensions only,
so the `.asc` needs no row and adds none). It was made by the owner's
local signing subkey
(`825D1B98FC8233A21FDF33266CB3A1E31A796990`, the 2-year-cycle local
signing subkey of the pinned master, expiring 2028-12-01 — the same
identity `.github/RELEASE.md` documents for the release-archive
lanes). Verification needs only the repo-pinned key, no keyserver
trip:

```bash
gpg --import .github/keys/oxyzenq-lts-public.asc
gpg --verify assets/zbmi-original-logo-2026.png.asc \
             assets/zbmi-original-logo-2026.png
```

A `Good signature from "rezky_nightky [oxyzenQ master]
<oxyzenQ@proton.me>"` line with the primary fingerprint
`42A3 798A 67CA A831 A6B3  A926 9877 FF11 4331 17A3` confirms the
logo's provenance end to end — the same trust anchor the tag
verification and the release archives use. The signature was cut at
the owner's console on 2026-12-15 (commit 6423d02) with
`gpg --local-user '825D1B98FC8233A21FDF33266CB3A1E31A796990!' --armor
--detach-sign`; re-signing is the same command, and a re-encoded logo
needs a fresh signature in the same commit as its new manifest row or
the old `.asc` fails verification exactly as it should.

## extend

When a file joins or leaves the signed set (new image, re-encode,
format change), regenerate all three sidecars over the same set in
the same commit — one lane refreshed without its siblings is the
drift the set exists to prevent. The three regeneration commands
(every raster format the gate scans lands here the same way):

```bash
find assets static/assets static/images -type f \
    \( -iname '*.png' -o -iname '*.webp' -o -iname '*.jpg' \
    -o -iname '*.jpeg' -o -iname '*.gif' -o -iname '*.svg' \
    -o -iname '*.avif' -o -iname '*.ico' \) | sort | xargs b3sum \
    > assets/signature.b3sum

find assets static/assets static/images -type f \
    \( -iname '*.png' -o -iname '*.webp' -o -iname '*.jpg' \
    -o -iname '*.jpeg' -o -iname '*.gif' -o -iname '*.svg' \
    -o -iname '*.avif' -o -iname '*.ico' \) | sort | xargs sha512sum \
    > assets/signature.sha512sum

find assets static/assets static/images -type f \
    \( -iname '*.png' -o -iname '*.webp' -o -iname '*.jpg' \
    -o -iname '*.jpeg' -o -iname '*.gif' -o -iname '*.svg' \
    -o -iname '*.avif' -o -iname '*.ico' \) | sort | while read -r f; do
    printf '%s  %s\n' "$(python3 -c "import hashlib,sys; print(hashlib.shake_256(open(sys.argv[1],'rb').read()).hexdigest(64))" "$f")" "$f"
done > assets/signature.shake256
```

1. Run the three commands from the repository root.
2. Update the table above in the same commit — the doc and the
   sidecars must never disagree about the signed set.
3. State why the bytes changed in the commit message (new artwork,
   re-encode, format change): a digest that moves without an
   explanation is the duplicate the signed set exists to catch.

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
