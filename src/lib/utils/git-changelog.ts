// SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
// SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

/**
 * The build-time git history reader (night-mclaren-720s).
 *
 * The floating changelog used to serve the CHANGELOG.md splice, which
 * is written BEFORE the release commit exists (the one-release-late
 * gap): the panel shipped one release behind the repo, exactly the
 * "release v80.8.5 missing" defect. This module reads the truth
 * instead - the git tag ranges themselves - at build time:
 *
 *  - a sliding window of the last N reachable `v*` tags, each
 *    section holding the commits between the previous reachable tag
 *    and the tag itself;
 *  - a leading "current" section when package.json's version sits
 *    AHEAD of the newest tag (commits since that tag, still untold) -
 *    the honest place where a just-cut release shows before its tag
 *    exists;
 *  - a fail-closed fallback to the CHANGELOG.md extractor when the
 *    checkout carries no git at all (a downloaded zip), so the panel
 *    never renders empty-by-construction.
 *
 * Authors and dates never enter the payload: the artifact provenance
 * gate (scripts/gates/check-artifact-provenance.ts) bans plaintext
 * identity from every shipped bundle, and the same law governs the
 * commit subjects here - mechanical redaction first, fail-closed drop
 * whole when a subject a redaction cannot clear. Nothing is invented:
 * what git recorded is what ships, or the entry drops.
 */

import type { ChangelogEntry, ChangelogSection } from './changelog.ts';

/** One release window worth of raw git material, newest first. */
export interface TagWindow {
	/** The tag name, always `v`-prefixed and trimmed. */
	tag: string;
	/** The release version the tag names (tag minus `v`). */
	version: string;
	/** The boundary tag below this release (null for the oldest
	 *  window in a cut - the range simply ends there). */
	previousTag: string | null;
	/** The raw commit subjects in the range, newest first. */
	subjects: string[];
}

/** The resolved payload the virtual module ships. */
export interface GitChangelog {
	/** The current package.json version (no `v`), the panel's badge. */
	version: string;
	/** The release sections, newest first - the sliding window,
	 *  with the current-version lead section first when it exists. */
	history: ChangelogSection[];
	/** The tag count the window shows (the ratchet the owner set). */
	shown: number;
	/** True when the repo holds more tags than the window shows -
	 *  the UI then offers the "see all tags" link. */
	truncated: boolean;
}

/** The tag window size: the owner's mitigation rule - the panel
 *  reads the last 10 tags, never the whole history. */
export const TAG_WINDOW = 10;

const TAG_RE = /^v\d+\.\d+\.\d+(?:-[A-Za-z0-9.]+)?$/;

/** The subjects the panel never serves even inside git history. */
const SKIP_SUBJECTS = [
	// The release ritual commit is provenance noise under its own
	// version heading: a "release v80.8.5" line inside the v80.8.5
	// section tells the reader nothing the heading has not already
	// said - and it is the FIRST subject of every range, so without
	// this law the panel opens every section with its own echo.
	/^release v\d+\.\d+\.\d+/i
];

/**
 * The ship-path identity law (changelog.ts's, kept in step by hand):
 * the needles match scripts/gates/check-artifact-provenance.ts
 * identityNeedles literals; a subject a redaction cannot clear
 * drops whole - git keeps it, the bundle never carries it.
 */
const IDENTITY_NEEDLES = [
	'rezky_nightky',
	'oxyzenQ)',
	'(oxyzenQ)',
	'oxyzenQ@proton.me',
	'Official Build by rezky_nightky',
	// The numeric GitHub handle rides commit trailers (git's own
	// `--format=%s` folds squash trailers into the subject line:
	// "remove this. Acked-by: the builder <130107241+...>"). The name
	// redacts; the bare number cannot - so the needle fails the whole
	// subject closed, exactly the provenance gate's law.
	'130107241'
];

/** The mechanical redactions, most specific pair first. */
const IDENTITY_REDACTIONS: [RegExp, string][] = [
	[/rezky_nightky \(oxyzenQ\)/g, 'the builder'],
	[/rezky_nightky/g, 'the builder'],
	[/\(oxyzenQ\)/g, '(the builder)'],
	[/oxyzenQ@proton\.me/g, "the builder's contact"]
];

/**
 * Redact one raw git subject for shipping. Returns null when the
 * subject carries identity a redaction cannot clear (fail-closed),
 * when it is ritual noise (a release line under its own release),
 * or when it is empty after trimming. The caller drops whole.
 */
export function redactSubject(raw: string): string | null {
	const subject = raw.trim();
	if (!subject) return null;
	if (SKIP_SUBJECTS.some((re) => re.test(subject))) return null;
	const redacted = IDENTITY_REDACTIONS.reduce(
		(carry, [pattern, replacement]) => carry.replace(pattern, replacement),
		subject
	);
	if (IDENTITY_NEEDLES.some((needle) => redacted.includes(needle))) return null;
	return redacted;
}

interface SemverParts {
	major: number;
	minor: number;
	patch: number;
	/** The matched `vX.Y.Z` core, so a suffix can be split off. */
	core: string;
}

function parseSemver(tag: string): SemverParts | null {
	const m = tag.match(/^v(\d+)\.(\d+)\.(\d+)(.*)$/);
	if (!m) return null;
	return {
		major: Number(m[1]),
		minor: Number(m[2]),
		patch: Number(m[3]),
		core: `v${m[1]}.${m[2]}.${m[3]}`
	};
}

/**
 * Sort `v*` release tags newest-first (semver, the deterministic
 * law). Pre-release tags sort BELOW the release they patch
 * (v80.8.0-rc.1 is older than v80.8.0), the semver law itself;
 * non-release tags (legacy names) drop out entirely - the window
 * is a release window.
 */
export function sortTags(rawTags: string[]): string[] {
	return rawTags
		.map((tag) => tag.trim().replace(/^refs\/tags\//, ''))
		.filter((tag) => TAG_RE.test(tag))
		.sort((a, b) => {
			const pa = parseSemver(a);
			const pb = parseSemver(b);
			if (!pa || !pb) return a.localeCompare(b);
			if (pa.major !== pb.major) return pb.major - pa.major;
			if (pa.minor !== pb.minor) return pb.minor - pa.minor;
			if (pa.patch !== pb.patch) return pb.patch - pa.patch;
			const sa = a.slice(pa.core.length);
			const sb = b.slice(pb.core.length);
			if (sa === sb) return 0;
			// Both are pre-releases of the same core: the later
			// pre-release is the newer tag (rc.2 > rc.1), so the
			// reversed comparison keeps newest-first order.
			if (sa && sb) return sb.localeCompare(sa, 'en', { numeric: true });
			// Exactly one is the bare release: the bare release is the
			// newer tag (v80.8.0 > v80.8.0-rc.1), the semver law - the
			// release sorts before the pre-release.
			return sa ? 1 : -1;
		});
}

/** The release version a tag names: the tag minus its `v`. */
export function versionOfTag(tag: string): string {
	return tag.replace(/^v/, '');
}

/**
 * Fold one window's subjects into the shipped section: every subject
 * walks the redaction law, and a window whose every subject drops
 * (ritual or identity) is no section - the same honest-empty law the
 * CHANGELOG.md extractor follows (a version heading over a blank
 * body never ships).
 */
export function windowToSection(window: TagWindow): ChangelogSection | null {
	const entries: ChangelogEntry[] = [];
	for (const subject of window.subjects) {
		const redacted = redactSubject(subject);
		if (redacted === null) continue;
		entries.push({ text: redacted, title: redacted, shas: [] });
	}
	if (entries.length === 0) return null;
	return {
		version: versionOfTag(window.tag),
		groups: [{ title: '', entries }]
	};
}

/**
 * Resolve the shipped payload from raw git material: the tag list
 * (any order, `refs/tags/` prefixes tolerated), the per-range
 * subject fetcher, the current package version, and the CHANGELOG.md
 * fallback for a checkout with no git (an extracted release zip).
 *
 * The sliding window: the last TAG_WINDOW tags newest-first, each
 * window spanning previous-tag..tag. `version` ahead of the newest
 * tag opens a current lead section (subjects since that tag) - the
 * gap that birthed this module. A version already tagged (or one
 * that only exists in the ledger) never duplicates a tagged window.
 */
export function buildGitChangelog(input: {
	/** Every tag ref the repo holds (`refs/tags/v80.8.5` or `v80.8.5`). */
	tags: string[];
	/** Subjects (newest first) for the range `previousTag..tag`; a
	 *  null previousTag reads from the beginning of history. */
	subjectsFor: (tag: string, previousTag: string | null) => string[];
	/** The current package.json version, no `v`. */
	version: string;
	/** The CHANGELOG.md text for the no-git fallback. */
	ledgerMarkdown: string;
	/** The CHANGELOG.md section extractor (kept injectable so this
	 *  module stays pure and unit-testable without node:fs). */
	fallbackExtractor: (markdown: string) => ChangelogSection[];
}): GitChangelog {
	const tags = sortTags(input.tags);
	if (tags.length === 0) {
		// No git truth at all (an extracted zip): the ledger the repo
		// ships is the fallback, honestly flagged as the full record.
		return {
			version: input.version,
			history: input.fallbackExtractor(input.ledgerMarkdown),
			shown: 0,
			truncated: false
		};
	}
	const history: ChangelogSection[] = [];
	// The current-version lead: package.json sits ahead of the newest
	// tag (the just-cut release whose tag does not exist yet, or the
	// commits already landing for the next one). Both cases show the
	// untold commits under the current version heading - the fix for
	// the one-release-late gap.
	const newest = tags[0];
	const currentLead = versionOfTag(newest) !== input.version;
	if (currentLead) {
		const section = windowToSection({
			tag: `v${input.version}`,
			version: input.version,
			previousTag: newest,
			subjects: input.subjectsFor(newest, null)
		});
		if (section) history.push(section);
	}
	const window = tags.slice(0, TAG_WINDOW);
	for (let i = 0; i < window.length; i++) {
		const tag = window[i];
		const previousTag = i + 1 < window.length ? window[i + 1] : null;
		const section = windowToSection({
			tag,
			version: versionOfTag(tag),
			previousTag,
			subjects: input.subjectsFor(tag, previousTag)
		});
		if (section) history.push(section);
	}
	return {
		version: input.version,
		history,
		shown: window.length,
		truncated: tags.length > window.length
	};
}
