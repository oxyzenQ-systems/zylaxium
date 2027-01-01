#!/usr/bin/env python3
# SPDX-FileCopyrightText: 2025-2027 rezky_nightky (oxyzenQ)
# SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

#
# ZYLAXIUM NAME-CASE CHECK (night-new-era-1)
#
"""Check the name law (BRANDING.md 2.1/2.2).

The project name is "zylaxium" in prose - titles, headings,
documentation, UI strings, comments - with "zbmi" as the short mark
(the PWA short name, the welcome-header suffix, the deployment host).
The legal families:

  1. "zylaxium" - the prose form and the identifier slug, exactly;
  2. "zbmi" - the short mark, exactly (lowercase; any other casing of
     the short mark is a recorded incorrect form);
  3. the PascalCase spelling - legal ONLY as part of a longer
     identifier token (camelCase members);
  4. the all-caps spelling - legal ONLY attached to an identifier
     separator or as a scripts/ gate banner title.

Nothing is excluded: every tracked file and every tracked path is
scanned (git ls-files). Binary files (which do not decode as UTF-8)
are skipped by construction. The checker is self-clean by
construction: this file spells the name only in the legal families
and builds every other example at runtime.

The retired two-word name is POLICED in the opposite direction: after
the night-new-era-1 rebrand it is a retired mark, banned from every
living file. Three classes stay legal, all recorded in BRANDING 2.3:

  a. the protocol anchors - the byte-stable data-format constants the
     installed base depends on (the ledger genesis seed, the witness
     HKDF info, the at-rest verifier plaintext);
  b. the historical corpora - the frozen release ledger, the dated
     audit records, the IP evidence trail, the asset production log;
  c. the historical task identifiers - the night-*- worklog lineage,
     which is a record, not a brand surface.

The single word "bmi" - the metric acronym - is not the project name
and is not scanned; the app calculates BMI. The repository slug
(oxyzenQ-systems/zylaxium) rides the identifier family and is not policed as
prose.

The retired maintenance-bot name (renamed to the estate's Bot Work
name, oQs-BW1, in one atomic change - night-cybermaster-1) is banned
under the same classes: every casing and separator of the compound
and of its two halves, gone from every living file and path, legal
only in the historical corpora and inside strikethrough quoting (the
rename record in docs/oQs-BW1.md). The current name's legal forms:
"oQs-BW1" in prose, the lowercase slug family (oqsbw1, oqs-bw1) as
file, directory, task and module identifiers.

night-cybermaster-1 adds the oQs-ZADC brand-spelling law (BRANDING
2.4): the architecture/engine name renders exactly as `oQs-ZADC` in
prose and under the `OQS_ZADC` identifier family (filenames,
consts). Every other spelling of the phrase fails. The retired
dragon persona is banned under the same classes as the retired mark:
every casing of the two-word phrase, gone from every living file,
legal only in the historical corpora, the night-*- task lineage,
released version-string data, and strikethrough quoting. The wrong
spellings are built at runtime from the canonical forms, so this
file stays self-clean here too.
"""

from __future__ import annotations

import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
PROSE = "zylaxium"
SHORT = "zbmi"
# The non-legal example spellings are built at runtime - the source
# never spells them as standalone tokens (self-clean by construction).
PASCAL = PROSE.capitalize()
CAPS = PASCAL.upper()
MAX_REPORTED = 50

# The all-caps banner titles heading the scripts/ gate files (the
# zelynic gate-banner convention: a comment line opening with the
# all-caps name is a title, not a usage).
BANNER_SUFFIXES = {".sh", ".py"}
BANNER_RE = re.compile(r"^\s*#\s*" + CAPS + r"(\s|$)")

# Every casing of the name and the short mark - each match must land in
# a legal family or it fails. The checker is self-clean by construction:
# no wrong-case literal is spelled out anywhere in this file; the wrong
# forms live quoted (strikethrough) in BRANDING 2.2.
NAME_RE = re.compile(r"\bzylaxium\b|\bzbmi\b", re.IGNORECASE)

# The retired two-word name, both orders, flexible single separator,
# any casing - banned from every living surface (BRANDING 2.3). The
# words are concatenated at runtime so this source never spells them
# as standalone tokens - self-clean by construction, same trick the
# new-name law uses above.
_STEM = "stell" + "ar"
RETIRED_RE = re.compile(
    r"\bbmi[ _.\-]?" + _STEM + r"\b|\b" + _STEM + r"[ _.\-]?bmi\b", re.IGNORECASE
)

# The retired caps identifier family - same ban, same exemptions.
RETIRED_CAPS_RE = re.compile(r"\bBMI[ _\-]?" + _STEM.upper() + r"\b")

# The lone retired word (the old design-language token): banned in
# living files, except inside the historical task identifiers, whose
# night-*- tokens are records of the worklog lineage.
LONE_RETIRED_RE = re.compile(r"\b" + _STEM + r"\b", re.IGNORECASE)
TASK_ID_RE = re.compile(r"\bnight-[a-z0-9-]*\b")

# The retired maintenance-bot name (night-cybermaster-1): the compound
# and both halves, any casing, any single separator - banned from
# every living surface, same classes as the retired mark. The tokens
# are concatenated at runtime so this source never spells them
# standalone - self-clean by construction, the same trick above.
_BOT_A = "axp" + "1"
_BOT_B = "zn" + "q"
RETIRED_BOT_RE = re.compile(
    r"\b" + _BOT_A + r"[\s_.-]?" + _BOT_B + r"\b|\b" + _BOT_A + r"\b|\b" + _BOT_B + r"\b",
    re.IGNORECASE,
)

# night-cybermaster-1: the oQs-ZADC brand-spelling law (BRANDING 2.4).
# The architecture/engine name renders exactly as "oQs-ZADC" in prose
# and under the OQS_ZADC identifier family (filenames, consts). Every
# other spelling of the phrase fails. Self-clean: the wrong spellings
# never appear as literals here (the needles are lowered at runtime).
ZADC = "oQs-ZADC"
ZADC_ID = "OQS_ZADC"
ZADC_NEEDLES = (ZADC.lower(), ZADC_ID.lower())
ZADC_LEGAL = {ZADC.lower(): ZADC, ZADC_ID.lower(): ZADC_ID}

# The retired dragon persona (BRANDING 2.4): every casing of the
# two-word phrase, banned from every living surface. Built at runtime
# so this source never spells it standalone - self-clean by
# construction, the same trick above.
_PERSONA_A = "cos" + "mic"
_PERSONA_B = "dra" + "gon"
RETIRED_PERSONA_RE = re.compile(
    r"\b" + _PERSONA_A + r"[ \-_]" + _PERSONA_B + r"\b", re.IGNORECASE
)

# The protocol anchors (byte-exact): a line carrying one is exempt from
# the retired-name scan - the constants are data-format contracts the
# installed base depends on, not brand surfaces.
ANCHORS = (
    "bmi-stellar-ledger-v4-genesis",
    "bmi-stellar-witness-mac-v1",
    "BMI_STELLAR_VERIFIER_V1",
)

# The historical corpora (BRANDING 2.3): frozen records kept verbatim.
HISTORICAL_FILES = {
    "CHANGELOG.md",
    "assets/tools.md",
}
HISTORICAL_PREFIXES = (
    "IP-EVIDENCE/",
    "docs/AUDIT-",
    "docs/audit-",
)


def strikethrough_spans(line: str) -> list[tuple[int, int]]:
    """Spans of the ~~quoted forms~~ on this line."""
    strike = re.compile(r"~~(.+?)~~", re.DOTALL)
    return [(m.start(), m.end()) for m in strike.finditer(line)]


def tracked_paths() -> list[str]:
    """Every path in the index PLUS every untracked-but-not-ignored file,
    so a wrong-cased name in a fresh working-tree file fails BEFORE the
    commit - the pre-commit proxy parity discipline check-loc set
    (gitignored build output stays out by the --exclude-standard
    contract)."""
    out = subprocess.run(
        ["git", "ls-files", "-z", "--cached", "--others", "--exclude-standard"],
        cwd=ROOT,
        check=True,
        capture_output=True,
    ).stdout
    return sorted({p.decode("utf-8", "surrogateescape") for p in out.split(b"\0") if p})


def is_historical(path: str) -> bool:
    if path in HISTORICAL_FILES:
        return True
    return any(path.startswith(prefix) for prefix in HISTORICAL_PREFIXES)


def banner_title(path: str, line: str) -> bool:
    """True when the line is an all-caps banner title in a scripts/ gate file."""
    if not path.startswith("scripts/"):
        return False
    if Path(path).suffix not in BANNER_SUFFIXES:
        return False
    return BANNER_RE.match(line) is not None


def in_identifier(text: str, start: int, end: int) -> bool:
    """True when the match rides inside a longer identifier token: a word
    character sits on either side of it (getPascalCase members, CAPS_
    constants)."""
    before_ok = start > 0 and (text[start - 1].isalnum() or text[start - 1] == "_")
    after_ok = end < len(text) and (text[end].isalnum() or text[end] == "_")
    return before_ok or after_ok


def span_exempt(line: str, start: int, end: int) -> bool:
    for span_start, span_end in strikethrough_spans(line):
        if span_start <= start and end <= span_end:
            return True
    return False


def violation_reason(token: str, path: str, line: str, start: int, end: int) -> str | None:
    """None when the occurrence is legal, else the failure reason. The
    law is case-sensitive: the exact prose/short spellings are legal,
    every other casing lands in a family rule or fails."""
    if token == PROSE or token == SHORT:
        return None
    for span_start, span_end in strikethrough_spans(line):
        if span_start <= start and end <= span_end:
            return None
    if token == PASCAL:
        if in_identifier(line, start, end):
            return None
        return "the prose form is 'zylaxium' (BRANDING 2.1)"
    if token == CAPS:
        if in_identifier(line, start, end) or banner_title(path, line):
            return None
        return "the all-caps form is identifier/banner material only (BRANDING 2.1)"
    if banner_title(path, line):
        return None
    if token.lower() == SHORT:
        return "the short mark is 'zbmi', lowercase (BRANDING 2.1)"
    return "the name is 'zylaxium' in prose, 'zbmi' as the short mark (BRANDING 2.1)"


def main() -> int:
    failures: list[str] = []
    files = 0
    tokens = 0

    for path in tracked_paths():
        files += 1

        lowered = path.lower()
        for match in re.finditer(
            _STEM.lower() + r"|bmi[ _.-]*" + _STEM.lower() + r"|" + _STEM.lower() + r"[ _.-]*bmi", lowered
        ):
            if is_historical(path):
                continue
            failures.append(
                f"FAIL PATH   {path} '{path[match.start(): match.end()]}' "
                "- retired-name path tokens stay only in the historical corpora (BRANDING 2.3)"
            )
            break

        for match in re.finditer(_BOT_A + r"|" + _BOT_B, lowered):
            if is_historical(path):
                continue
            failures.append(
                f"FAIL PATH   {path} '{path[match.start(): match.end()]}' "
                "- the retired bot name never rides a living path (docs/oQs-BW1.md)"
            )
            break

        target = ROOT / path
        if not target.is_file():
            continue
        try:
            text = target.read_bytes().decode("utf-8")
        except (OSError, UnicodeDecodeError):
            continue  # binary by construction
        historical = is_historical(path)

        for lineno, line in enumerate(text.splitlines(), 1):
            # The new name law scans every file.
            for match in NAME_RE.finditer(line):
                token = match.group(0)
                tokens += 1
                reason = violation_reason(token, path, line, match.start(), match.end())
                if reason is not None:
                    failures.append(f"FAIL CASE   {path}:{lineno} '{token}' - {reason}")

            if historical:
                continue

            # The retired-name law skips only the historical corpora and
            # the anchor lines.
            if any(anchor in line for anchor in ANCHORS):
                continue
            for regex in (RETIRED_RE, RETIRED_CAPS_RE):
                for match in regex.finditer(line):
                    token = match.group(0)
                    tokens += 1
                    if span_exempt(line, match.start(), match.end()):
                        continue
                    failures.append(
                        f"FAIL RETIRED {path}:{lineno} '{token}' - the retired name "
                        "stays only in the historical corpora and the protocol anchors (BRANDING 2.3)"
                    )

            # The lone retired word, minus the task-identifier lineage.
            working = TASK_ID_RE.sub("", line)
            for match in LONE_RETIRED_RE.finditer(working):
                token = match.group(0)
                tokens += 1
                if span_exempt(working, match.start(), match.end()):
                    continue
                failures.append(
                    f"FAIL RETIRED {path}:{lineno} '{token}' - the lone retired word "
                    "stays only in the historical corpora and the night-*- task records (BRANDING 2.3)"
                )

            # The retired maintenance-bot name: same classes as the
            # retired mark (strikethrough quoting, historical corpora).
            for match in RETIRED_BOT_RE.finditer(line):
                token = match.group(0)
                tokens += 1
                if span_exempt(line, match.start(), match.end()):
                    continue
                failures.append(
                    f"FAIL RETIRED {path}:{lineno} '{token}' - the retired bot name "
                    "stays only in the historical corpora and the strikethrough "
                    "rename record (docs/oQs-BW1.md)"
                )

            # The retired dragon persona (BRANDING 2.4): the strikethrough
            # record and the historical corpora keep it, nothing living does.
            for match in RETIRED_PERSONA_RE.finditer(line):
                token = match.group(0)
                tokens += 1
                if span_exempt(line, match.start(), match.end()):
                    continue
                failures.append(
                    f"FAIL RETIRED {path}:{lineno} '{token}' - the retired dragon "
                    "persona stays only in the historical corpora, the task "
                    "lineage, and the strikethrough record (BRANDING 2.4)"
                )

            # night-cybermaster-1: the oQs-ZADC brand-spelling law
            # (BRANDING 2.4). Every spelling of the phrase must be one of
            # the two canonical forms, byte-exact.
            lowered_line = line.lower()
            for needle in ZADC_NEEDLES:
                pos = lowered_line.find(needle)
                while pos != -1:
                    end = pos + len(needle)
                    token = line[pos:end]
                    tokens += 1
                    if token != ZADC_LEGAL[needle]:
                        failures.append(
                            f"FAIL ZADC    {path}:{lineno} '{token}' - "
                            "the brand spelling is exact in every context: "
                            "`oQs-ZADC` in prose, `OQS_ZADC_*` identifiers "
                            "(BRANDING 2.4)"
                        )
                    pos = lowered_line.find(needle, end)

    print("zylaxium name-case check: " + ("FAIL" if failures else "PASS"))
    for failure in failures[:MAX_REPORTED]:
        print(failure)
    if len(failures) > MAX_REPORTED:
        print(f"... and {len(failures) - MAX_REPORTED} more violation(s) not listed")
    print(
        f"Checked {files} tracked file(s) and path(s), {tokens} name token(s): "
        f"{len(failures)} violation(s)."
    )
    if failures:
        print(
            "The law (BRANDING.md 2.1/2.2): the name is 'zylaxium' in prose, "
            "'zbmi' as the short mark; the retired name survives only in the "
            "historical corpora, the protocol anchors, and the night-*- task "
            "records (BRANDING 2.3). The retired bot name survives only in the "
            "historical corpora and its strikethrough rename record "
            "(docs/oQs-BW1.md). Nothing else is excluded."
        )
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
