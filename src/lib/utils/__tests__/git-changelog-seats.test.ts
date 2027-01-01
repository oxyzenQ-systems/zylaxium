// SPDX-FileCopyrightText: 2025-2027 rezky_nightky (oxyzenQ)
// SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

import { describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { devSeatTagRefs, prepareGitHistory } from '../git-changelog';

// The seats' own law (night-cybermaster-3, its zero-tags heal and
// its public mirror): how the hot dev server may read the checkout,
// and how a build container whose origin cannot serve the refresh
// still reads the whole tag truth. The pure history fold - the tag
// sort, the window cap, the fallback - stays in
// git-changelog.test.ts.

describe('devSeatTagRefs', () => {
	it('keeps the read-only law when the checkout carries its tags', () => {
		// Local refs exist: the dev seat reads them and nothing else - no
		// fetch, no rev-parse, the checkout is never touched.
		const calls: string[][] = [];
		const runGit = (args: string[]): string[] | null => {
			calls.push(args);
			if (args[0] === 'for-each-ref') return ['refs/tags/v80.11.0'];
			return [];
		};
		expect(devSeatTagRefs(runGit)).toEqual(['refs/tags/v80.11.0']);
		expect(calls).toEqual([['for-each-ref', '--format=%(refname)', 'refs/tags']]);
	});

	it('heals the zero-tags checkout through the production seat refresh', () => {
		// The owner's bootstrap clone shape: --depth=1 --single-branch
		// --no-tags carries no truth to read, and the one-write ledger
		// holds no sections - the read-only law alone served the empty
		// panel. The heal borrows the production seat's refresh and the
		// release windows resolve again.
		const root = mkdtempSync(path.join(tmpdir(), 'zylaxium-changelog-devseat-'));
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
			for (let minor = 0; minor <= 2; minor++) {
				writeFileSync(path.join(source, 'release.txt'), `release ${minor}\n`);
				git(source, ['add', 'release.txt']);
				git(source, ['commit', '-m', `release v80.${minor}.0`]);
				git(source, ['tag', `v80.${minor}.0`]);
			}

			execFileSync(
				'git',
				[
					'clone',
					'--depth=1',
					'--single-branch',
					'--no-tags',
					'--branch=main',
					`file://${source}`,
					checkout
				],
				{ stdio: 'ignore' }
			);
			expect(git(checkout, ['for-each-ref', '--format=%(refname)', 'refs/tags']).trim()).toBe('');

			const tags = devSeatTagRefs((args) => git(checkout, args).split('\n').filter(Boolean));

			expect(tags).toHaveLength(3);
			expect(git(checkout, ['rev-parse', '--is-shallow-repository']).trim()).toBe('false');
			expect(git(checkout, ['log', '--format=%s', 'v80.1.0..v80.2.0']).trim()).toBe(
				'release v80.2.0'
			);
		} finally {
			rmSync(root, { recursive: true, force: true });
		}
	});
});

describe('prepareGitHistory public mirror retry', () => {
	it('retries the failed origin refresh against the public mirror once', () => {
		// The Vercel shape: the origin cannot serve the refresh, the
		// mirror can - the same fetch, the mirror's URL in front, then
		// the unshallow verification continues exactly as before.
		const calls: string[][] = [];
		let shallowReads = 0;
		const runGit = (args: string[]): string[] | null => {
			calls.push(args);
			if (args[0] === 'rev-parse') return [shallowReads++ === 0 ? 'true' : 'false'];
			if (args[0] === 'fetch') {
				return args.includes('https://example.invalid/zylaxium.git') ? [] : null;
			}
			if (args[0] === 'for-each-ref') return ['refs/tags/v80.11.0'];
			return [];
		};

		expect(prepareGitHistory(runGit, 'https://example.invalid/zylaxium.git')).toEqual([
			'refs/tags/v80.11.0'
		]);
		expect(calls).toEqual([
			['rev-parse', '--is-shallow-repository'],
			['fetch', '--unshallow', '--tags', '--quiet', '--no-recurse-submodules'],
			[
				'fetch',
				'https://example.invalid/zylaxium.git',
				'--unshallow',
				'--tags',
				'--quiet',
				'--no-recurse-submodules'
			],
			['rev-parse', '--is-shallow-repository'],
			['for-each-ref', '--format=%(refname)', 'refs/tags']
		]);
	});

	it('never touches the public mirror when the origin refresh succeeds', () => {
		const calls: string[][] = [];
		const runGit = (args: string[]): string[] | null => {
			calls.push(args);
			if (args[0] === 'rev-parse') return ['false'];
			if (args[0] === 'fetch') return [];
			if (args[0] === 'for-each-ref') return ['refs/tags/v80.11.0'];
			return [];
		};

		expect(prepareGitHistory(runGit, 'https://example.invalid/zylaxium.git')).toEqual([
			'refs/tags/v80.11.0'
		]);
		expect(calls).toEqual([
			['rev-parse', '--is-shallow-repository'],
			['fetch', '--tags', '--quiet', '--no-recurse-submodules'],
			['for-each-ref', '--format=%(refname)', 'refs/tags']
		]);
	});

	it('fails closed when the mirror cannot serve the shallow checkout either', () => {
		const fetches: string[][] = [];
		const runGit = (args: string[]): string[] | null => {
			if (args[0] === 'rev-parse') return ['true'];
			if (args[0] === 'fetch') {
				fetches.push(args);
				return null;
			}
			throw new Error('partial refs must not be read as complete history');
		};

		expect(prepareGitHistory(runGit, 'https://example.invalid/zylaxium.git')).toBeNull();
		expect(fetches).toHaveLength(2);
	});

	it('heals the broken-origin shallow checkout through the mirror - the Vercel shape', () => {
		// The build container's own shape: a shallow no-tags checkout
		// whose origin can no longer serve it (the clone credentials
		// die before the build reads git). The repository's public
		// mirror still serves anonymously, and the window reads whole.
		const root = mkdtempSync(path.join(tmpdir(), 'zylaxium-changelog-mirror-'));
		const source = path.join(root, 'source');
		const checkout = path.join(root, 'checkout');
		const git = (cwd: string, args: string[]): string =>
			execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
		const runGit = (args: string[]): string[] | null => {
			try {
				return git(checkout, args).split('\n').filter(Boolean);
			} catch {
				return null;
			}
		};

		try {
			execFileSync('git', ['init', '--initial-branch=main', source], { stdio: 'ignore' });
			git(source, ['config', 'user.name', 'Changelog Proof']);
			git(source, ['config', 'user.email', 'proof@example.invalid']);
			git(source, ['config', 'commit.gpgsign', 'false']);
			git(source, ['config', 'tag.gpgSign', 'false']);
			for (let minor = 0; minor <= 2; minor++) {
				writeFileSync(path.join(source, 'release.txt'), `release ${minor}\n`);
				git(source, ['add', 'release.txt']);
				git(source, ['commit', '-m', `release v80.${minor}.0`]);
				git(source, ['tag', `v80.${minor}.0`]);
			}

			execFileSync(
				'git',
				[
					'clone',
					'--depth=1',
					'--single-branch',
					'--no-tags',
					'--branch=main',
					`file://${source}`,
					checkout
				],
				{ stdio: 'ignore' }
			);
			// The origin dies: an unreachable path stands in for the
			// expired build credential only the mirror survives.
			git(checkout, ['remote', 'set-url', 'origin', `file://${root}/no-such-remote`]);

			const tags = prepareGitHistory(runGit, `file://${source}`);

			expect(tags).toHaveLength(3);
			expect(git(checkout, ['rev-parse', '--is-shallow-repository']).trim()).toBe('false');
			expect(git(checkout, ['log', '--format=%s', 'v80.1.0..v80.2.0']).trim()).toBe(
				'release v80.2.0'
			);
		} finally {
			rmSync(root, { recursive: true, force: true });
		}
	});
});
