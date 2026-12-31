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
| assets/zbmi-original-logo-2026.png              | 1225804 | `1c175035b5c659ebc745b887efd021e51ca6deaeea15c67649f6b65e0fb32c8a` |
| assets/demo-zylaxium-gauge-active.png           | 245417  | `e2fdf9b44f96f7e1d7e3f755e46bc0443aef2c0478ba3925dfa1a83121feb2e6` |
| assets/demo-zylaxium-gauge.png                  | 251127  | `4d84bf97ef22eb05fb9602a05b347a9fc363f091a2864d25f168c2211bbe924b` |
| assets/demo-zylaxium-home-page.png              | 243162  | `e6dab38ace65aa9c4424807111b88fad5f205f8546fe24fd7cd8da52cc5a803b` |
| assets/demo-zylaxium-results.png                | 305584  | `723e80784b99b170c57d2349a3c9c571a482304021f0a14a2c4e2d53c36bea66` |
| assets/demo-zylaxium-snapshot.png               | 274947  | `031f6b97cf73cd725fea491ff2d942c71b9f0e414a3559cb9a0ae075a24380bc` |
| static/assets/bmi-logo-masters-1024.png         | 901823  | `61611e2c03ed4cc88d8475ef74fe7312571c7b9409643d73ee7d6775d5c2f8d8` |
| static/assets/bmi-logo-masters-128.png          | 18936   | `276d8bf7b3dd00f1708df53a8d35559ba69d4a96c93ea7729622f14917ae5c64` |
| static/assets/bmi-logo-masters-180.png          | 35333   | `65a0e81383a0de59db6c297a4a1ef6ce7281f4e166aa86566d2e3b7cc1260a98` |
| static/assets/bmi-logo-masters-192.png          | 39703   | `d64bd5659af0fff77c9dd58654f75372f7443cbc9af811ec563bc812ef9f3b99` |
| static/assets/bmi-logo-masters-216.png          | 49107   | `e212cc7fb68aa6f4c105389e6eaa5316a97912de5a1eb7714a148a7c5cffba28` |
| static/assets/bmi-logo-masters-256.png          | 69406   | `668e72347a71d12ec008305c552d57874a3d96d4278b4dc1394694b19ee6472f` |
| static/assets/bmi-logo-masters-512-maskable.png | 147078  | `aa1c491a91dda9c06b7ac925dee6c1375d20628d7e67fc9cf2e1ee4bce28d08a` |
| static/assets/bmi-logo-masters-512.png          | 258538  | `9b87c14b41de76c3202fa034638088e3e8968880fa7e3fa687cfee8c065efa0b` |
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

## the logo's detached signature (withdrawn with the plate swap)

The master plate changed on 2026-12-31 (the owner's pre-LTS pick,
night-cybermaster-2): the detached OpenPGP signature that rode the
previous plate was withdrawn in the same change, because a signature
over the old bytes is evidence about artwork this tree no longer ships.
A signature is not an image and the signed set does not and cannot own
one — the manifest pins file bytes, not OpenPGP armor (the gate scans
image extensions only, so the `.asc` needs no row and adds none). The
fresh signature is cut by the owner's local signing subkey
(`825D1B98FC8233A21FDF33266CB3A1E31A796990`, the 2-year-cycle local
signing subkey, expiring 2028-12-01 — the same identity
`.github/RELEASE.md` documents for the release-archive lanes) on the
owner's machine after pulling this change, and lands as its own commit
beside the new plate. Until that commit lands, the master ships without
a detached signature by design — the three digest lanes below still
pin its exact bytes. Verification, once the signature returns, needs
only the repo-pinned key, no keyserver trip:

```bash
gpg --import .github/keys/oxyzenq-lts-public.asc
gpg --verify assets/zbmi-original-logo-2026.png.asc \
             assets/zbmi-original-logo-2026.png
```

A `Good signature from "rezky_nightky [oxyzenQ master]
<oxyzenQ@proton.me>"` line with the primary fingerprint
`42A3 798A 67CA A831 A6B3  A926 9877 FF11 4331 17A3` confirms the
logo's provenance end to end — the same trust anchor the tag
verification and the release archives use. The signing command is the
one the 2026-12-15 signature was cut with:
`gpg --local-user '825D1B98FC8233A21FDF33266CB3A1E31A796990!' --armor
--detach-sign`, and a re-encoded logo needs a fresh signature in the
same change as its new manifest row or the old `.asc` fails
verification exactly as it should.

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
