#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
# SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial
#
# ZYLAXIUM TRACKED-NAMES GATE (night-cybermaster-1, the zyntralium
# check-tracked-names lineage)
#
# The second wall behind .gitignore: no git-TRACKED file may carry a
# secret name or a junk name. .gitignore stops a careless `git add`;
# this seat stops the path around it — `git add -f`, a rename, a
# tool that writes into the tree — by failing the wholesale run on
# the tracked path itself, by name.
#
# What it refuses, on the basename or the directory:
#   secrets: .env, .env.* (.env.example excepted), .secret,
#            *.secret, secrets/, *.pem, *.key, id_rsa*, id_ed25519*
#   junk:    target/, *.o (no object rides this tree), *.profraw,
#            *.gcda, *.gcno, core, core.N, *.tmp, *.bak, *.orig,
#            *.rej, *.swp, *.swo, *~, .DS_Store, Thumbs.db, .idea/,
#            .vscode/, *.log, and the cache and build trees of every
#            toolchain: __pycache__/, *.pyc, *.pyo, .mypy_cache/,
#            .pytest_cache/, .ruff_cache/, .hypothesis/, .tox/,
#            .nox/, *.egg-info/, .venv/, venv/, node_modules/,
#            .cache/, .direnv/, .eslintcache, *.tsbuildinfo,
#            coverage/, .svelte-kit/, build/, dist/, .vercel/,
#            CMakeCache.txt, CMakeFiles/, cmake-build-*/,
#            compile_commands.json
#   junk:    the project's own scratch and staging seats, root-anchored
#            where the name is generic: .auto-update/, payload/,
#            signatures/, zylaxium-build-*.zip* (the CI lanes that
#            land artifacts inside the work tree), proof-report.json,
#            proof-log.txt (the runtime proof's root outputs),
#            package-lock.json (deno.lock is the one committed
#            lockfile), .oqs-bw1/, scripts/proof/.chrome/ (the pinned
#            browser binary), and the AI workdirs (worklog.md, codex/,
#            agent/, other ai/).
# The two lists mirror .gitignore by design; a pattern added there
# joins here in the same change.
#
# Usage: bash scripts/gates/check-tracked-names.sh
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
cd "$REPO_ROOT"

python3 - <<'PYEOF'
import re
import subprocess
import sys

SECRET = [re.compile(p) for p in (
    r"(^|/)\.env(\.[^/]*)?$", r"(^|/)\.secret$", r"\.secret$",
    r"^secrets/", r"\.pem$", r"\.key$",
    r"(^|/)id_rsa[^/]*$", r"(^|/)id_ed25519[^/]*$",
)]
JUNK = [re.compile(p) for p in (
    r"(^|/)__pycache__/", r"\.py[co]$", r"(^|/)target/", r"\.o$",
    r"\.(profraw|gcda|gcno)$", r"(^|/)core(\.[0-9]+)?$",
    r"\.(tmp|bak|orig|rej|swp|swo)$", r"~$",
    r"(^|/)\.DS_Store$", r"(^|/)Thumbs\.db$",
    r"(^|/)\.idea/", r"(^|/)\.vscode/",
    r"(^|/)(\.mypy_cache|\.pytest_cache|\.ruff_cache|\.hypothesis"
    r"|\.tox|\.nox|\.venv|venv|node_modules|\.cache|\.direnv)/",
    r"\.egg-info/", r"\.(eslintcache|tsbuildinfo)$", r"(^|/)CMakeFiles/",
    r"(^|/)CMakeCache\.txt$", r"(^|/)cmake-build-[^/]*/",
    r"(^|/)compile_commands\.json$",
    # The build trees and logs .gitignore names for this project.
    r"\.log$", r"(^|/)coverage/",
    r"(^|/)(\.svelte-kit|build|dist|\.vercel)/",
    # The project's own scratch and staging seats. Root-anchored where
    # the name is generic (a source directory called payload/ below the
    # root is not an artifact); the tracked tree carries none of them.
    r"^(\.auto-update|payload|signatures|\.oqs-bw1)/",
    r"^zylaxium-build-[^/]*\.zip", r"^proof-(report\.json|log\.txt)$",
    r"^package-lock\.json$", r"^scripts/proof/\.chrome/",
    r"(^|/)(worklog\.md|codex/|agent/|other ai/)",
)]


def allowed(path):
    # The lanes the project tracks on purpose: the env template.
    return path == ".env.example"


tracked = subprocess.run(
    ["git", "ls-files", "-z"], check=True, capture_output=True
).stdout.split(b"\0")
findings = []
for raw in tracked:
    if not raw:
        continue
    path = raw.decode("utf-8", "surrogateescape")
    if allowed(path):
        continue
    for kind, rules in (("secret", SECRET), ("junk", JUNK)):
        if any(rule.search(path) for rule in rules):
            findings.append("  %s name tracked: %s" % (kind, path))
            break
if findings:
    print("TRACKED-NAMES FAIL (%d finding(s)):" % len(findings))
    for finding in findings[:20]:
        print(finding)
    if len(findings) > 20:
        print("  ... and %d more" % (len(findings) - 20))
    print("  a secret or junk name never rides a commit; untrack it:")
    print("    git rm --cached <path>   (the .gitignore wall then owns it)")
    sys.exit(1)
print("OK: no secret or junk name is tracked")
PYEOF
