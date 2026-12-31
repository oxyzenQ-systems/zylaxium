#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
# SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial
#
# ZYLAXIUM LANGUAGE DISCIPLINE CHECK (night-cybermaster-1, the
# zyntralium check-language lineage)
#
# Owner rule: the repository is English-only — comments, docs, script
# text, and string literals alike (chat may be mixed-language;
# committed artifacts never are). The emoji sweep (gate-keepers.sh
# section [11]) already blocks emoji-class codepoints; this gate
# closes the two leak paths that sweep cannot see:
#
#   1. Non-Latin scripts (CJK ideographs, kana, Hangul, Cyrillic,
#      Greek, Arabic, Hebrew, Thai, Devanagari, fullwidth forms, the
#      zero-width joiner) in any text file. Intentional Unicode
#      coverage data self-declares with a marker comment — the same
#      discipline as # LOC_EXEMPT: (no hardcoded allowlist in this
#      script, the exemption lives with the file it exempts):
#
#        // NON_LATIN_FIXTURE: <one-line justification>   (ts)
#        # NON_LATIN_FIXTURE: <one-line justification>    (sh/py)
#
#   2. Indonesian vocabulary — the real-world leak vector: the owner
#      works in mixed-language chat, and a directive quoted verbatim
#      into a comment or doc is exactly how non-English lands in an
#      otherwise English tree. The word set is informal-register,
#      case-sensitive, word-bounded, and curated for zero false
#      positives on this repository's English: words colliding with
#      English usage or metric names are deliberately excluded.
#
# The zylaxium adaptation (recorded, deliberate): in zyntralium the
# marker exempts only the non-Latin seat, because its data fixtures
# are CJK/Cyrillic and never Indonesian. zylaxium SHIPS multilingual
# product UI — src/lib/i18n/locales/ carries the en, id, ja, zh
# dictionaries, and id.ts is Indonesian localization data by design
# — so here the marker exempts BOTH seats: the i18n dictionaries and
# their tests self-declare as product data, while Indonesian prose
# in comments, docs, and every other file stays banned outright.
#
# Excluded from both checks: .git/, target/, assets/, dist/,
# node_modules/, __pycache__/, .svelte-kit/, .vercel/ (build output,
# binary assets, and compiled bytecode — a .pyc embeds its source's
# UTF-8 string constants and would re-flag them as prose), *.lock,
# *.png, the CHANGELOG root file and the dated audit records and
# IP-EVIDENCE/ (frozen historical records — archive content is never
# rewritten, the same exclusion policy as every other gate), and
# this script itself (the word set below would match its own
# detector definition). Commit messages follow the same English-only
# rule but are not tree content at gate time — CI and review own
# that surface.
#
# Usage: scripts/gates/check-language.sh
#
# Output: one line per finding (kind, file:line, snippet), capped at
# 20 with an overflow count; a summary line; exit 0 clean / exit 1
# on any finding.
#
# Platform: UNIX-only (python3 stdlib).

set -euo pipefail

python3 - <<'PYEOF'
import os
import re
import sys

# Non-Latin script codepoint ranges — coverage, not enumeration (the
# same philosophy as the emoji sweep: block the classes that matter).
NON_LATIN_RANGES = (
    (0x0370, 0x03FF),  # Greek (incl. Coptic)
    (0x0400, 0x04FF),  # Cyrillic
    (0x0530, 0x058F),  # Armenian
    (0x0590, 0x05FF),  # Hebrew
    (0x0600, 0x06FF),  # Arabic
    (0x0900, 0x097F),  # Devanagari
    (0x0E00, 0x0E7F),  # Thai
    (0x1100, 0x11FF),  # Hangul Jamo
    (0x1780, 0x17FF),  # Khmer
    (0x3040, 0x30FF),  # Hiragana + Katakana
    (0x3400, 0x4DBF),  # CJK Extension A
    (0x4E00, 0x9FFF),  # CJK Unified Ideographs
    (0xAC00, 0xD7AF),  # Hangul Syllables
    (0xF900, 0xFAFF),  # CJK Compatibility Ideographs
    (0xFB50, 0xFDFF),  # Arabic Presentation Forms-A
    (0xFE70, 0xFEFF),  # Arabic Presentation Forms-B
    (0xFF01, 0xFF9F),  # Fullwidth forms + halfwidth kana
    (0x200D, 0x200D),  # Zero-Width Joiner
)

# Indonesian informal register, case-sensitive and word-bounded. The
# zyntralium set, re-verified against this tree: every entry is
# disjoint from zylaxium's English technical vocabulary and from the
# locale-key grammar (dot-notation identifiers), so a hit outside a
# self-declared fixture is a true positive. Two zyntralium entries
# are dropped here because this tree's English uses them honestly:
# "trims" (the verb, "the runtime cache trims to 60 entries") and
# "pun" (the noun, "no pun intended") — the same zero-false-positive
# rule that shaped the zyntralium set, applied to this vocabulary.
INDONESIAN_WORDS = (
    "absurb", "adalah", "aduh", "aja", "ampun", "anjay", "anjir",
    "anjrit", "astaga", "banget", "banyak", "belom", "bener",
    "beneran", "bgt", "bikin", "blm", "bnyk", "bodoh", "bre", "buset",
    "butuh", "capek", "cepet", "coba", "cobain", "cok", "cpt", "cuma",
    "cuy", "dapet", "deh", "dgn", "digunakan", "dikit", "dipake",
    "dong", "dulu", "emang", "emg", "elo", "elu", "gampang",
    "gausa", "gapapa", "gara2", "gatel", "gimana", "gni",
    "gmn", "goblok", "gpp", "gtu", "gua", "gue", "gw", "harusnya",
    "hanya", "hilang", "ilang", "jg", "jgn", "kalo", "kalau",
    "kayak", "kayaknya", "kecepatan",
    "kepake", "kek", "keren", "klo", "koneksi", "krn", "lambat",
    "langsung", "lho", "makasi", "makasih", "masalah",
    "memang", "mantap", "merupakan", "ngak", "nganggo", "nggak",
    "nih", "njir", "nyari", "nyoba", "nyesel", "pakai", "pake",
    "punya", "ribet", "santai", "saya", "sialan",
    "sih", "simpel", "skrip", "smua", "solusi", "sudah", "sdh",
    "sepertinya", "serius", "sumpah", "supaya", "susah",
    "terus", "tolol", "tlong", "tolong", "trus", "tuh",
    "udah", "udh", "usah", "utk", "waduh", "wkwk", "woy",
    "yaudah", "ydh", "yg",
)

INDONESIAN_RE = re.compile(r"\b(?:" + "|".join(INDONESIAN_WORDS) + r")\b")

SKIP_DIRS = {
    ".git",
    "target",
    "assets",
    "dist",
    "node_modules",
    "__pycache__",  # compiled bytecode embeds source string constants
    ".svelte-kit",  # build output
    ".vercel",  # build output
}
SKIP_FILES = {
    "CHANGELOG.md",  # frozen historical record
    "check-language.sh",  # this detector's own word set
}
SKIP_PREFIXES = (
    "docs/AUDIT-",  # frozen dated audit records
    "docs/audit-",  # frozen dated audit records
    "IP-EVIDENCE/",  # the provenance vault — frozen records
)
SKIP_SUFFIXES = (".png", ".lock")
MARKER = "NON_LATIN_FIXTURE:"


def is_non_latin(cp):
    return any(lo <= cp <= hi for lo, hi in NON_LATIN_RANGES)


files = []
for root, dirnames, filenames in os.walk("."):
    dirnames[:] = sorted(d for d in dirnames if d not in SKIP_DIRS)
    for name in sorted(filenames):
        if name in SKIP_FILES or name.endswith(SKIP_SUFFIXES):
            continue
        path = os.path.join(root, name)
        norm = path[2:] if path.startswith("./") else path
        if any(norm.startswith(p) for p in SKIP_PREFIXES):
            continue
        files.append(path)

findings = []
for path in files:
    try:
        with open(path, encoding="utf-8") as fh:
            text = fh.read()
    except (UnicodeDecodeError, OSError):
        continue  # binary or unreadable — not language content
    exempt = MARKER in text
    for lineno, line in enumerate(text.splitlines(), 1):
        if any(is_non_latin(ord(ch)) for ch in line) and not exempt:
            findings.append(
                "  non-Latin script: %s:%d: %s"
                % (path, lineno, line.strip()[:80])
            )
            continue
        # The zylaxium adaptation: the marker exempts both seats —
        # the i18n product dictionaries declare themselves; prose
        # everywhere else answers to the word set.
        word = None if exempt else INDONESIAN_RE.search(line)
        if word:
            findings.append(
                "  Indonesian (%s): %s:%d: %s"
                % (word.group(0), path, lineno, line.strip()[:80])
            )

for f in findings[:20]:
    print(f)
if len(findings) > 20:
    print("  ... and %d more finding(s) not listed" % (len(findings) - 20))

print(
    "language gate: %d file(s) checked, %d finding(s)"
    % (len(files), len(findings))
)
sys.exit(1 if findings else 0)
PYEOF
