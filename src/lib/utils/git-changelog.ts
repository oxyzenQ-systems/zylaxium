// SPDX-FileCopyrightText: 2025-2027 rezky_nightky (oxyzenQ)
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
 *    and the tag itself - the oldest shown window is bounded by the
 *    next tag in the full list (the 11th when the window caps), never
 *    by the beginning of history;
 *  - a leading "current" section when package.json's version sits
 *    AHEAD of the newest tag (commits since that tag, read to HEAD,
 *    never to the root) - the honest place where a just-cut release
 *    shows before its tag exists;
 *  - a fail-closed fallback to the CHANGELOG.md extractor when the
 *    checkout carries no git at all (a downloaded zip), or when any
 *    range git cannot resolve sinks the whole path: a half-read
 *    window would be a lie about history, so the panel never serves
 *    one.
 *
 * The serving shape is the owner's ledger mockup
 * (night-cybermaster-3): each section is the version heading, the one
 * "changed" label, then one entry per commit - its title line
 * followed by its own short digest, never the full message body -
 * newest tag at the top of the window, oldest at the bottom.
 *
 * Authors and dates never enter the payload: the artifact provenance
 * gate (scripts/gates/check-artifact-provenance.ts) bans plaintext
 * identity from every shipped bundle, and the same law governs the
 * commit subjects here - mechanical redaction first, fail-closed drop
 * whole when a subject a redaction cannot clear. Nothing is invented:
 * what git recorded is what ships, or the entry drops.
 */

import type { ChangelogEntry, ChangelogSection } from './changelog.ts';

/** One commit as the panel serves it: the short digest and the title
 *  line - the subject, never the full message body (the owner's
 *  mockup law, night-cybermaster-3). */
export interface GitCommit {
	/** The short digest (`%h`), the provenance pill under the title. */
	sha: string;
	/** The raw commit subject (title) line. */
	subject: string;
}

/** One release window worth of raw git material, newest first. */
export interface TagWindow {
	/** The tag name, always `v`-prefixed and trimmed. */
	tag: string;
	/** The release version the tag names (tag minus `v`). */
	version: string;
	/** The boundary tag below this release (null for the oldest
	 *  window in a cut - the range simply ends there). */
	previousTag: string | null;
	/** The raw commits in the range, newest first: each one's title
	 *  line with its own short digest. */
	commits: GitCommit[];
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
 * subject carries identity a redaction cannot clear (fail-closed)
 * or when it is empty after trimming. The caller drops whole.
 *
 * The release ritual line deliberately SHIPS: `release v80.8.5` is
 * the first subject of its range and the repository's own record -
 * the panel mirrors the GitHub commit list, it does not
 * editorialize the line away.
 */
export function redactSubject(raw: string): string | null {
	const subject = raw.trim();
	if (!subject) return null;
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
 * The current lead's read direction: commits since the newest tag,
 * bounded by HEAD - never by the beginning of history. The lead
 * answers "what is new since the newest release", so its range must
 * end at the working tree's HEAD; a bare-tag read would dump the
 * repository's whole history into the current-version section.
 */
export function headCommitsFor(
	newestTag: string,
	commitsFor: (range: string) => GitCommit[] | null
): GitCommit[] | null {
	return commitsFor(`${newestTag}..HEAD`);
}

/** Keep user-level `log.showSignature` from adding GPG verifier output
 *  to stdout, where the build would mistake it for commit lines. The
 *  format asks for exactly the serving shape - the short digest, the
 *  unit separator, the subject (title) line: one line per commit, the
 *  title only, never the full message body. */
export function gitCommitArgs(range: string): string[] {
	return ['-c', 'log.showSignature=false', 'log', range, '--format=%h%x1f%s'];
}

/**
 * Split one `git log --format=%h%x1f%s` stdout block into commits. A
 * line without the digest-separator-title shape (an empty line, a
 * stray read, a separator with no digest) is not a commit read - it
 * drops whole, never ships as a bogus digest or a bogus title (the
 * same drop law redactSubject follows on the subject side).
 */
export function parseCommitLines(lines: string[]): GitCommit[] {
	const commits: GitCommit[] = [];
	for (const line of lines) {
		const separator = line.indexOf('\x1f');
		if (separator < 1) continue;
		const sha = line.slice(0, separator).trim();
		if (!sha) continue;
		commits.push({ sha, subject: line.slice(separator + 1) });
	}
	return commits;
}

/**
 * The read-only tag ref listing - the one command shape that names
 * the tag refs, shared by the two seats: the production build (which
 * refreshes and deepens first, prepareGitHistory) and the dev server
 * (which reads the local refs as-is while the checkout carries its
 * tags - devSeatTagRefs owns the zero-tags exception).
 */
export function tagRefArgs(): string[] {
	return ['for-each-ref', '--format=%(refname)', 'refs/tags'];
}

/**
 * Refresh the tag refs and ancestry before a production build reads
 * release windows. Vercel can provide a shallow checkout with some
 * older tags already present; the presence of any tag is not proof
 * that the newest tag or the range history is available. Always fetch
 * tags, and ask shallow clones for the complete tagged history.
 *
 * The build container's origin cannot always serve that fetch (the
 * Vercel checkout rides the clone's credentials in its remote, and
 * they do not live until the build reads git - the platform's own
 * shallow-clone shape). A public repository has a mirror no
 * credential can lock out: its own anonymous https URL, taken from
 * the manifest's repository field. When the origin fetch fails and
 * the caller passes that mirror, the same refresh runs against it
 * once when the origin fails, leaves the checkout shallow, or reports
 * success without exposing any tag refs - and a checkout whose origin
 * cannot serve still reads the whole tag truth.
 *
 * The injected runner keeps this decision testable without allowing
 * Git or filesystem access into the pure history fold above.
 */
export function prepareGitHistory(
	runGit: (args: string[]) => string[] | null,
	publicRemote?: string
): string[] | null {
	const shallow = runGit(['rev-parse', '--is-shallow-repository'])?.[0] === 'true';
	const refreshArgs = (source?: string): string[] => [
		'fetch',
		...(source === undefined ? [] : [source]),
		...(shallow ? ['--unshallow'] : []),
		'--tags',
		'--quiet',
		'--no-recurse-submodules'
	];
	const refresh = (source?: string): string[] | null => {
		const fetched = runGit(refreshArgs(source));
		if (fetched === null) return null;
		if (shallow) {
			const stillShallow = runGit(['rev-parse', '--is-shallow-repository'])?.[0] === 'true';
			// If the unshallow fetch failed or the checkout remains shallow,
			// do not present a partial tag window as complete history.
			if (stillShallow) return null;
		}
		return runGit(tagRefArgs());
	};
	let tags = refresh();
	// The origin could not serve a complete refresh (failed fetch, still
	// shallow, or no tag refs): the public mirror answers anonymously.
	// Some build hosts report a successful fetch while leaving the
	// checkout without tag refs (for example, an origin that serves the
	// shallow checkout but not its tag namespace). Treat that as a
	// failed refresh and retry through the public mirror as well.
	if ((tags === null || tags.length === 0) && publicRemote !== undefined)
		tags = refresh(publicRemote);
	return tags;
}

/**
 * The dev seat's tag read. The hot dev server reads the local tag
 * refs read-only - no fetch, no unshallow, a dev server never
 * mutates a checkout that already carries the truth. The zero-tags
 * checkout is the one exception, and it is the owner's own bootstrap
 * shape (`--depth=1 --single-branch --no-tags`): it carries no truth
 * to read, and the one-write ledger holds no sections to fall back
 * to, so the read-only law alone served the empty panel on a fully
 * tagged repository. The exception borrows the production seat's
 * refresh once - fetch the tags, unshallow a shallow clone, then
 * read - and not a bare `fetch --tags`, which leaves a shallow
 * clone's `newestTag..HEAD` lead grafted at the boundary (the
 * commits between the newest tag and HEAD hang on no tag), a
 * half-read window the fail-closed law forbids. A checkout the heal
 * cannot reach (no git at all, offline) keeps the ledger path
 * exactly as before. The heal carries the public mirror the
 * production seat retries through, for the checkout whose origin
 * cannot serve even the heal's own fetch.
 */
export function devSeatTagRefs(
	runGit: (args: string[]) => string[] | null,
	publicRemote?: string
): string[] | null {
	const local = runGit(tagRefArgs());
	if (local !== null && local.length > 0) return local;
	return prepareGitHistory(runGit, publicRemote);
}

/**
 * Fold one window's commits into the shipped section, in the owner's
 * ledger mockup shape: the one "changed" label over the entries, and
 * every entry its commit's title line with its own short digest as
 * the provenance pill. Each subject walks the redaction law, and a
 * window whose every entry drops (identity only - the release line
 * ships) is no section - the same honest-empty law the CHANGELOG.md
 * extractor follows (a version heading over a blank body never
 * ships).
 */
export function windowToSection(window: TagWindow): ChangelogSection | null {
	const entries: ChangelogEntry[] = [];
	for (const commit of window.commits) {
		const redacted = redactSubject(commit.subject);
		if (redacted === null) continue;
		entries.push({ text: redacted, title: redacted, shas: [commit.sha] });
	}
	if (entries.length === 0) return null;
	return {
		version: versionOfTag(window.tag),
		groups: [{ title: 'changed', entries }]
	};
}

/**
 * Resolve the shipped payload from raw git material: the tag list
 * (any order, `refs/tags/` prefixes tolerated), the per-range commit
 * fetcher, the current package version, and the CHANGELOG.md fallback
 * for a checkout with no git (an extracted release zip).
 *
 * The sliding window: the last TAG_WINDOW tags newest-first, each
 * window spanning previous-tag..tag - the previous tag comes from
 * the FULL tag list, so a capped window's oldest section is bounded
 * by the next tag (the 11th), never by the beginning of history.
 * `version` ahead of the newest tag opens a current lead section
 * (commits from that tag to HEAD) - the gap that birthed this
 * module. A version already tagged (or one that only exists in the
 * ledger) never duplicates a tagged window.
 *
 * Fail-closed: a fetcher null means git could not resolve a range at
 * all, and one unresolvable range sinks the WHOLE git path to the
 * ledger fallback - a window some of whose sections cannot be read
 * must never ship half-read.
 */
export function buildGitChangelog(input: {
	/** Every tag ref the repo holds (`refs/tags/v80.8.5` or `v80.8.5`). */
	tags: string[];
	/** Commits (newest first) for one range string: `lower..tag`
	 *  walks a release window, `tag..HEAD` walks the current lead,
	 *  a bare tag is the oldest window of a small repo. A null return
	 *  means the range could not be resolved - the caller fails
	 *  closed, it never substitutes an empty read. */
	commitsFor: (range: string) => GitCommit[] | null;
	/** The current package.json version, no `v`. */
	version: string;
	/** The CHANGELOG.md text for the no-git fallback. */
	ledgerMarkdown: string;
	/** The CHANGELOG.md section extractor (kept injectable so this
	 *  module stays pure and unit-testable without node:fs). */
	fallbackExtractor: (markdown: string) => ChangelogSection[];
}): GitChangelog {
	/** The fail-closed sink: no git truth, or one unresolvable range,
	 *  ships the ledger whole (shown 0, honest ledger record) - never
	 *  a partial window. */
	const ledger = (): GitChangelog => ({
		version: input.version,
		history: input.fallbackExtractor(input.ledgerMarkdown),
		shown: 0,
		truncated: false
	});
	const tags = sortTags(input.tags);
	if (tags.length === 0) {
		// No git truth at all (an extracted zip): the ledger the repo
		// ships is the fallback, honestly flagged as the full record.
		return ledger();
	}
	const history: ChangelogSection[] = [];
	// The current-version lead: package.json sits ahead of the newest
	// tag (the just-cut release whose tag does not exist yet, or the
	// commits already landing for the next one). The lead reads
	// newest tag..HEAD - "what is new since the newest release" -
	// never the bare tag, which would fold the whole history into the
	// current-version heading.
	const newest = tags[0];
	const currentLead = versionOfTag(newest) !== input.version;
	if (currentLead) {
		const commits = headCommitsFor(newest, input.commitsFor);
		if (commits === null) return ledger();
		const section = windowToSection({
			tag: `v${input.version}`,
			version: input.version,
			previousTag: newest,
			commits
		});
		if (section) history.push(section);
	}
	const window = tags.slice(0, TAG_WINDOW);
	for (let i = 0; i < window.length; i++) {
		const tag = window[i];
		// The boundary law: the lower bound comes from the FULL tag
		// list, not the window slice - the oldest shown window of a
		// capped repo reads down to the 11th tag, so truncation can
		// never fold every older commit into its last section. Only a
		// repo with no tag below its oldest window (a small repo)
		// reads the bare tag, and there the range honestly ends at
		// the beginning of history.
		const lower = i + 1 < tags.length ? tags[i + 1] : null;
		const commits = input.commitsFor(lower ? `${lower}..${tag}` : tag);
		if (commits === null) return ledger();
		const section = windowToSection({
			tag,
			version: versionOfTag(tag),
			previousTag: lower,
			commits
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
