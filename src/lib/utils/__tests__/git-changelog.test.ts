// SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
// SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

import { describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import {
	buildGitChangelog,
	gitSubjectArgs,
	headSubjectsFor,
	prepareGitHistory,
	redactSubject,
	sortTags,
	TAG_WINDOW,
	versionOfTag,
	windowToSection
} from '../git-changelog';
import { extractChangelogHistory } from '../changelog';

describe('redactSubject', () => {
	it('passes an ordinary commit subject untouched', () => {
		expect(redactSubject('add sign logo asset')).toBe('add sign logo asset');
	});

	it('ships the release ritual line (the GitHub mirror law)', () => {
		// The release commit is the first subject of its range and the
		// repository's own record: the panel mirrors the GitHub commit
		// list, it does not editorialize the line away.
		expect(redactSubject('release v80.9.0-rc.1')).toBe('release v80.9.0-rc.1');
	});

	it('redacts the builder identity mechanically', () => {
		expect(redactSubject('Internal research: night-1 by rezky_nightky (oxyzenQ)')).toBe(
			'Internal research: night-1 by the builder'
		);
	});

	it('drops whole the subject a redaction cannot clear', () => {
		// Fail-closed: the surviving needle means the bundle never
		// carries the subject (the artifact provenance law).
		expect(redactSubject('signed off as oxyzenQ) in prose')).toBeNull();
	});

	it('drops an empty subject', () => {
		expect(redactSubject('   ')).toBeNull();
	});
});

describe('sortTags', () => {
	it('orders release tags newest first and drops non-release names', () => {
		expect(
			sortTags([
				'refs/tags/v80.8.4',
				'refs/tags/heritage-3.2',
				'v80.8.5',
				'refs/tags/1.0',
				'v80.8.0-rc.1',
				'v80.8.0'
			])
		).toEqual(['v80.8.5', 'v80.8.4', 'v80.8.0', 'v80.8.0-rc.1']);
	});

	it('sorts pre-releases below the release they patch', () => {
		expect(sortTags(['v80.8.0', 'v80.8.0-rc.1'])).toEqual(['v80.8.0', 'v80.8.0-rc.1']);
	});

	it('orders mixed major lines numerically', () => {
		expect(sortTags(['v9.0.0', 'v10.0.0', 'v80.7.3'])).toEqual(['v80.7.3', 'v10.0.0', 'v9.0.0']);
	});
});

describe('versionOfTag', () => {
	it('strips the v prefix', () => {
		expect(versionOfTag('v80.8.5')).toBe('80.8.5');
	});
});

describe('headSubjectsFor', () => {
	it('reads the lead through newest tag..HEAD, never to the root', () => {
		// The lead answers "what is new since the newest release": its
		// range must end at HEAD. A bare-tag read would fold the whole
		// repository history into the current-version section.
		const seen: string[] = [];
		const subjects = headSubjectsFor('v80.8.5', (range: string): string[] | null => {
			seen.push(range);
			return ['Internal research: night-next-1 docs sweep'];
		});
		expect(seen).toEqual(['v80.8.5..HEAD']);
		expect(subjects).toEqual(['Internal research: night-next-1 docs sweep']);
	});
});

describe('gitSubjectArgs', () => {
	it('keeps user signature-verification output out of commit subjects', () => {
		expect(gitSubjectArgs('v80.10.0..v80.11.0')).toEqual([
			'-c',
			'log.showSignature=false',
			'log',
			'v80.10.0..v80.11.0',
			'--format=%s'
		]);
	});
});

describe('prepareGitHistory', () => {
	it('refreshes tags and fully fetches ancestry from a shallow checkout', () => {
		const calls: string[][] = [];
		let shallowReads = 0;
		const runGit = (args: string[]): string[] | null => {
			calls.push(args);
			if (args[0] === 'rev-parse') return [shallowReads++ === 0 ? 'true' : 'false'];
			if (args[0] === 'for-each-ref') return ['refs/tags/v80.11.0'];
			return [];
		};

		expect(prepareGitHistory(runGit)).toEqual(['refs/tags/v80.11.0']);

		expect(calls).toEqual([
			['rev-parse', '--is-shallow-repository'],
			['fetch', '--unshallow', '--tags', '--quiet', '--no-recurse-submodules'],
			['rev-parse', '--is-shallow-repository'],
			['for-each-ref', '--format=%(refname)', 'refs/tags']
		]);
	});

	it('refreshes tags in a complete checkout without an unshallow request', () => {
		const calls: string[][] = [];
		const runGit = (args: string[]): string[] | null => {
			calls.push(args);
			if (args[0] === 'rev-parse') return ['false'];
			if (args[0] === 'for-each-ref') return ['refs/tags/v80.11.0'];
			return [];
		};

		expect(prepareGitHistory(runGit)).toEqual(['refs/tags/v80.11.0']);

		expect(calls).toEqual([
			['rev-parse', '--is-shallow-repository'],
			['fetch', '--tags', '--quiet', '--no-recurse-submodules'],
			['for-each-ref', '--format=%(refname)', 'refs/tags']
		]);
	});

	it('falls back instead of trusting a shallow clone when unshallowing fails', () => {
		let shallowReads = 0;
		const runGit = (args: string[]): string[] | null => {
			if (args[0] === 'rev-parse') {
				shallowReads++;
				return ['true'];
			}
			if (args[0] === 'fetch') return null;
			throw new Error('partial refs must not be read as complete history');
		};

		expect(prepareGitHistory(runGit)).toBeNull();
		expect(shallowReads).toBe(2);
	});

	it('recovers a missing newest release from a partial-tag shallow clone', () => {
		const root = mkdtempSync(path.join(tmpdir(), 'zylaxium-changelog-'));
		const source = path.join(root, 'source');
		const checkout = path.join(root, 'checkout');
		const git = (cwd: string, args: string[]): string =>
			execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });

		try {
			execFileSync('git', ['init', '--initial-branch=main', source], { stdio: 'ignore' });
			git(source, ['config', 'user.name', 'Changelog Proof']);
			git(source, ['config', 'user.email', 'proof@example.invalid']);
			git(source, ['config', 'commit.gpgsign', 'false']);
			git(source, ['config', 'tag.gpgSign', 'false']);
			for (let minor = 0; minor <= 11; minor++) {
				writeFileSync(path.join(source, 'release.txt'), `release ${minor}\n`);
				git(source, ['add', 'release.txt']);
				git(source, ['commit', '-m', `release v80.${minor}.0`]);
				git(source, ['tag', `v80.${minor}.0`]);
			}

			execFileSync('git', ['clone', '--depth=1', '--branch=main', `file://${source}`, checkout], {
				stdio: 'ignore'
			});
			const tagsBefore = git(checkout, ['tag', '--list', 'v*']).trim().split('\n');
			expect(tagsBefore).toHaveLength(1);
			expect(git(checkout, ['rev-parse', '--is-shallow-repository']).trim()).toBe('true');

			const tags = prepareGitHistory((args) => git(checkout, args).split('\n').filter(Boolean));

			expect(git(checkout, ['rev-parse', '--is-shallow-repository']).trim()).toBe('false');
			expect(tags).toHaveLength(12);
			expect(git(checkout, ['tag', '--list', 'v*']).trim().split('\n')).toHaveLength(12);
			expect(git(checkout, ['log', '--format=%s', 'v80.10.0..v80.11.0']).trim()).toBe(
				'release v80.11.0'
			);
		} finally {
			rmSync(root, { recursive: true, force: true });
		}
	});
});

describe('windowToSection', () => {
	it('folds subjects into one group and nulls an all-dropped window', () => {
		const section = windowToSection({
			tag: 'v80.8.5',
			version: '80.8.5',
			previousTag: 'v80.8.4',
			subjects: ['release v80.8.5 long-horizon stars.', 'add sign logo asset']
		});
		expect(section?.groups).toHaveLength(1);
		// The release line ships first - the range's own newest commit.
		expect(section?.groups[0].entries.map((e) => e.title)).toEqual([
			'release v80.8.5 long-horizon stars.',
			'add sign logo asset'
		]);
		// A window whose every subject drops (identity only, since the
		// release line ships) is no section: no version heading over a
		// blank body.
		expect(
			windowToSection({
				tag: 'v80.8.5',
				version: '80.8.5',
				previousTag: 'v80.8.4',
				subjects: ['signed off as oxyzenQ) in prose']
			})
		).toBeNull();
	});
});

describe('buildGitChangelog', () => {
	// A miniature repo shaped like the owner's defect: v80.8.5 is the
	// newest tag while package.json rides beside it. Every range the
	// module may read is keyed by its range string; an unkeyed range
	// is a fixture bug and fails closed (null) - the same law the
	// real fetcher obeys.
	const fixtures = () => {
		const requested: string[] = [];
		const ranges: Record<string, string[]> = {
			// Commits between v80.8.4 and v80.8.5 - the exact range the
			// floating window used to miss (the one-release-late gap),
			// opening with the release ritual line.
			'v80.8.4..v80.8.5': [
				'release v80.8.5 long-horizon stars.',
				'Internal research: night-signature-1 lane documented',
				'add sign logo asset'
			],
			// HEAD is already two commits past the newest tag: the
			// current lead reads newest tag..HEAD, never to the root.
			'v80.8.5..HEAD': ['Internal research: night-next-1 docs sweep', 'bump assets'],
			'v80.8.3..v80.8.4': [
				'release v80.8.4 long-horizon stars.',
				'Internal research: night-cve-140097 patch Vite dev server exposure',
				'chore(deps): maintenance deps weekly'
			],
			'v80.8.0..v80.8.3': ['release v80.8.3', 'docs: fix link'],
			'v80.7.9..v80.8.0': ['release v80.8.0', 'feat: the well'],
			// The oldest window of a small repo: no lower tag exists,
			// the range is the bare tag itself.
			'v80.7.9': []
		};
		return {
			tags: [
				'refs/tags/v80.8.5',
				'refs/tags/v80.8.4',
				'refs/tags/v80.8.3',
				'refs/tags/v80.8.0',
				'refs/tags/v80.7.9'
			],
			subjectsFor: (range: string): string[] | null => {
				requested.push(range);
				return ranges[range] ?? null;
			},
			requested,
			version: '80.8.5',
			ledgerMarkdown: '# Changelog\n',
			fallbackExtractor: extractChangelogHistory
		};
	};

	it('shows the newest tagged release complete, release line first', () => {
		const input = fixtures();
		const payload = buildGitChangelog(input);
		// package.json equals the newest tag: no lead section.
		expect(input.requested).not.toContain('v80.8.5..HEAD');
		const versions = payload.history.map((s) => s.version);
		expect(versions).toEqual(['80.8.5', '80.8.4', '80.8.3', '80.8.0']);
		const v8085 = payload.history[0];
		expect(v8085.groups[0].entries.map((e) => e.title)).toEqual([
			'release v80.8.5 long-horizon stars.',
			'Internal research: night-signature-1 lane documented',
			'add sign logo asset'
		]);
	});

	it('opens a current lead section bounded by HEAD when package.json sits ahead', () => {
		const input = fixtures();
		input.version = '80.8.6';
		const payload = buildGitChangelog(input);
		// The just-cut release the tag list cannot know yet: the lead
		// section is the HEAD commits since v80.8.5 under v80.8.6.
		expect(input.requested).toContain('v80.8.5..HEAD');
		expect(payload.history[0].version).toBe('80.8.6');
		expect(payload.history[0].groups[0].entries.map((e) => e.title)).toEqual([
			'Internal research: night-next-1 docs sweep',
			'bump assets'
		]);
		expect(payload.history.map((s) => s.version)).toEqual([
			'80.8.6',
			'80.8.5',
			'80.8.4',
			'80.8.3',
			'80.8.0'
		]);
	});

	it('caps the window at TAG_WINDOW and bounds the oldest shown window by the 11th tag', () => {
		// Eleven tags: the window reads ten, the eleventh stays behind
		// the link - and bounds the oldest shown window, so truncation
		// can never fold the rest of history into its last section.
		const tags: string[] = [];
		for (let i = 1; i <= 11; i++) {
			tags.push(`v80.${i}.0`);
		}
		const requested: string[] = [];
		const payload = buildGitChangelog({
			tags,
			subjectsFor: (range: string): string[] | null => {
				requested.push(range);
				return ['feat: entry'];
			},
			version: '80.11.0',
			ledgerMarkdown: '',
			fallbackExtractor: () => []
		});
		expect(payload.shown).toBe(TAG_WINDOW);
		expect(payload.truncated).toBe(true);
		expect(payload.history).toHaveLength(TAG_WINDOW);
		// The newest window reads from the second tag as before.
		expect(requested).toContain('v80.10.0..v80.11.0');
		// The boundary law: the oldest shown window (v80.2.0) reads
		// down to the 11th tag (v80.1.0), never to the root.
		expect(requested).toContain('v80.1.0..v80.2.0');
		expect(requested).not.toContain('v80.2.0');
	});

	it('reads the oldest window of a small repo as the bare tag itself', () => {
		const input = fixtures();
		buildGitChangelog(input);
		// Five tags, all inside the window: the oldest (v80.7.9) has
		// no lower tag, so its range is the bare tag - the range
		// honestly ends at the beginning of history there.
		expect(input.requested).toContain('v80.7.9');
	});

	it('does not flag truncation when every tag fits the window', () => {
		const payload = buildGitChangelog(fixtures());
		expect(payload.truncated).toBe(false);
		expect(payload.shown).toBe(5);
	});

	it('fails closed to the ledger when any range cannot resolve', () => {
		const ledger = [
			'## [80.8.5]',
			'',
			'### Changed',
			'- **add sign logo asset** _(6423d02)_',
			''
		].join('\n');
		const input = fixtures();
		input.ledgerMarkdown = ledger;
		// One unresolvable range (the exact defect a corrupted clone
		// produces: a missing object fails the revision walk) sinks the
		// whole git path - the payload ships the ledger whole, never a
		// partial window.
		input.subjectsFor = (range: string): string[] | null =>
			range === 'v80.8.4..v80.8.5' ? null : ['feat: entry'];
		const payload = buildGitChangelog(input);
		expect(payload.shown).toBe(0);
		expect(payload.truncated).toBe(false);
		expect(payload.history[0].version).toBe('80.8.5');
		expect(payload.history[0].groups[0].entries[0].title).toBe('add sign logo asset');
	});

	it('falls back to the CHANGELOG.md record when the checkout has no tags', () => {
		const ledger = [
			'## [80.8.5]',
			'',
			'### Changed',
			'- **add sign logo asset** _(6423d02)_',
			''
		].join('\n');
		const payload = buildGitChangelog({
			tags: [],
			subjectsFor: () => {
				throw new Error('git must never be consulted on the fallback path');
			},
			version: '80.8.5',
			ledgerMarkdown: ledger,
			fallbackExtractor: extractChangelogHistory
		});
		expect(payload.shown).toBe(0);
		expect(payload.truncated).toBe(false);
		expect(payload.history[0].version).toBe('80.8.5');
		expect(payload.history[0].groups[0].entries[0].title).toBe('add sign logo asset');
	});

	it('never carries identity through the payload (the provenance law)', () => {
		const input = fixtures();
		const flat = JSON.stringify(buildGitChangelog(input));
		for (const needle of ['rezky_nightky', 'oxyzenQ)', '130107241']) {
			expect(flat).not.toContain(needle);
		}
	});
});
