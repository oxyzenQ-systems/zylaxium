// SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
// SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

import { describe, expect, it } from 'vitest';
import {
	buildGitChangelog,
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

	it('drops the release ritual line under its own release', () => {
		expect(redactSubject('release v80.8.5 long-horizon stars.')).toBeNull();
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

describe('windowToSection', () => {
	it('folds subjects into one group and nulls an all-ritual window', () => {
		const section = windowToSection({
			tag: 'v80.8.5',
			version: '80.8.5',
			previousTag: 'v80.8.4',
			subjects: ['release v80.8.5 long-horizon stars.', 'add sign logo asset']
		});
		expect(section?.groups).toHaveLength(1);
		expect(section?.groups[0].entries.map((e) => e.title)).toEqual(['add sign logo asset']);
		// A window that dissolves into the ritual line alone is no
		// section: no version heading over a blank body.
		expect(
			windowToSection({
				tag: 'v80.8.5',
				version: '80.8.5',
				previousTag: 'v80.8.4',
				subjects: ['release v80.8.5 long-horizon stars.']
			})
		).toBeNull();
	});
});

describe('buildGitChangelog', () => {
	// A miniature repo shaped like the owner's defect: v80.8.4 is the
	// newest tag while package.json already says 80.8.5.
	const fixtures = () => {
		const ranges: Record<string, string[]> = {
			// Commits between v80.8.4 and v80.8.5 - the exact range the
			// floating window used to miss (the one-release-late gap).
			'v80.8.4..v80.8.5': [
				'release v80.8.5 long-horizon stars.',
				'Internal research: night-signature-1 lane documented',
				'add sign logo asset'
			],
			// HEAD is already two commits past the newest tag.
			'v80.8.5': ['Internal research: night-next-1 docs sweep', 'bump assets'],
			'v80.8.3..v80.8.4': [
				'release v80.8.4 long-horizon stars.',
				'Internal research: night-cve-140097 patch Vite dev server exposure',
				'chore(deps): maintenance deps weekly'
			],
			'v80.8.0..v80.8.3': ['release v80.8.3', 'docs: fix link'],
			'v80.7.9..v80.8.0': ['release v80.8.0', 'feat: the well'],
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
			subjectsFor: (tag: string, previousTag: string | null) =>
				ranges[previousTag ? `${previousTag}..${tag}` : tag] ?? [],
			version: '80.8.5',
			ledgerMarkdown: '# Changelog\n',
			fallbackExtractor: extractChangelogHistory
		};
	};

	it('shows the newest tagged release complete, fixing the one-release-late gap', () => {
		const payload = buildGitChangelog(fixtures());
		// package.json equals the newest tag: no lead section, and the
		// v80.8.5 section carries every non-ritual commit in range.
		const versions = payload.history.map((s) => s.version);
		expect(versions).toEqual(['80.8.5', '80.8.4', '80.8.3', '80.8.0']);
		const v8085 = payload.history[0];
		expect(v8085.groups[0].entries.map((e) => e.title)).toEqual([
			'Internal research: night-signature-1 lane documented',
			'add sign logo asset'
		]);
	});

	it('opens a current lead section when package.json sits ahead of the newest tag', () => {
		const input = fixtures();
		input.version = '80.8.6';
		const payload = buildGitChangelog(input);
		// The just-cut release the tag list cannot know yet: the lead
		// section is the HEAD commits since v80.8.5 under v80.8.6.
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

	it('caps the window at TAG_WINDOW tags and flags the truncation', () => {
		// Eleven tags: the window reads ten, the eleventh stays behind
		// the link.
		const tags: string[] = [];
		for (let i = 1; i <= 11; i++) {
			tags.push(`v80.${i}.0`);
		}
		const payload = buildGitChangelog({
			tags,
			subjectsFor: () => ['feat: entry'],
			version: 'v80.11.0'.replace(/^v/, ''),
			ledgerMarkdown: '',
			fallbackExtractor: () => []
		});
		expect(payload.shown).toBe(TAG_WINDOW);
		expect(payload.truncated).toBe(true);
		expect(payload.history).toHaveLength(TAG_WINDOW);
	});

	it('does not flag truncation when every tag fits the window', () => {
		const payload = buildGitChangelog(fixtures());
		expect(payload.truncated).toBe(false);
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
