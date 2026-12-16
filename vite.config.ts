// SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
// SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial
import adapter from '@sveltejs/adapter-vercel';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { sveltekit } from '@sveltejs/kit/vite';
import { visualizer } from 'rollup-plugin-visualizer';
import { type UserConfig, type Plugin } from 'vite';
import { createRequire } from 'node:module';
import { execFileSync } from 'child_process';
import { readFileSync } from 'node:fs';
import path from 'path';
import { extractChangelogHistory } from './src/lib/utils/changelog.ts';
import { buildGitChangelog } from './src/lib/utils/git-changelog.ts';

/**
 * Pins resolution for @noble/hashes/argon2.js whose exports field
 * fails in some Vite versions during production builds.
 *
 * CRITICAL: createRequire MUST be scoped to the project root (process.cwd()),
 * NOT import.meta.url. Vite may bundle/relocate the config, and createRequire won't walk up
 * from a temp directory to find project packages.
 */
function pinCryptoDeps(): Plugin {
	const projectRoot = process.cwd();
	const req = createRequire(path.resolve(projectRoot, 'package.json'));
	return {
		name: 'pin-crypto-deps',
		enforce: 'pre',
		resolveId(id) {
			if (id === '@noble/hashes/argon2.js') {
				return req.resolve('@noble/hashes/argon2.js');
			}
			if (id === '@zxcvbn-ts/core') {
				// Pin to ESM entry — CJS entry causes "exports is not defined" in browser
				return req.resolve('@zxcvbn-ts/core/dist/index.esm.js');
			}
			if (id === '@zxcvbn-ts/language-common') {
				return req.resolve('@zxcvbn-ts/language-common/dist/index.esm.js');
			}
		}
	};
}

/**
 * Serves the floating changelog's payload as a virtual module
 * (night-cafe-6, rebuilt night-mclaren-720s). The panel used to read
 * the CHANGELOG.md splice - written before the release commit exists,
 * so the newest release always showed one release late. It now reads
 * the git truth at build time: the last ten `v*` tag ranges (the
 * owner's sliding window, the oldest shown section bounded by the
 * next tag in the full list - never the beginning of history), with
 * a current-version lead section while package.json sits ahead of
 * the newest tag (read to HEAD, never to the root), and the
 * CHANGELOG.md extractor as the fail-closed fallback: a checkout
 * with no git, or one where any range cannot resolve, serves the
 * ledger - never a half-read window. The
 * subject redaction follows the artifact provenance identity law
 * (src/lib/utils/git-changelog.ts); authors and dates never enter the
 * payload. Every build re-runs git, so the served history is the
 * repository's own record, never a generated artifact that can go
 * stale.
 *
 * The self-deepening law (night-mclaren-720s fix-up): CI and Vercel
 * build containers clone shallow and WITHOUT tags, so a naive read
 * finds zero tags and the plugin silently serves the ledger fallback
 * - the "no change on the live site" failure. Before resolving, a
 * clone with no tags deepens itself: `git fetch --tags --quiet` (and
 * an unshallow pass when the repo is a shallow cut, so the tag ranges
 * can actually resolve). Every fetch is guarded and best-effort: a
 * locked-down runner or an offline build falls back to the ledger
 * exactly as before - the panel never renders empty-by-construction.
 */
function changelogLatest(): Plugin {
	const VIRTUAL_ID = 'virtual:changelog-latest';
	const RESOLVED_ID = '\0' + VIRTUAL_ID;
	/**
	 * Read git safely at build time. Every command runs with stdio
	 * guards and a try/catch fail-closed to null - a checkout with no
	 * git (an extracted zip) falls back to the ledger, a shallow
	 * checkout that cannot deepen falls back the same way. Range
	 * queries are read-only; the one mutation is the guarded
	 * self-deepening fetch below.
	 */
	function gitLines(args: string[]): string[] | null {
		try {
			const out = execFileSync('git', args, {
				encoding: 'utf-8',
				stdio: ['ignore', 'pipe', 'ignore'],
				cwd: process.cwd()
			});
			return out.split('\n').filter((line) => line.length > 0);
		} catch {
			return null;
		}
	}
	/** The no-tags self-deepening: fetch the tag refs (and the history
	 *  they point at) from the clone's own origin. CI tokens and
	 *  Vercel's checkout carry auth in the remote URL; a runner that
	 *  refuses stays on the ledger fallback. A repo that already holds
	 *  tags (the local dev clone) never pays the fetch. */
	function deepenIfTagless(): void {
		const existing = gitLines(['for-each-ref', '--format=%(refname)', 'refs/tags']);
		if (existing && existing.length > 0) return;
		gitLines(['fetch', '--tags', '--quiet', '--no-recurse-submodules']);
		// A shallow cut cannot walk `prevTag..tag` even with the refs in
		// place - deepen once so the ranges resolve.
		if (gitLines(['rev-parse', '--is-shallow-repository'])?.[0] === 'true') {
			gitLines(['fetch', '--unshallow', '--quiet', '--no-recurse-submodules']);
		}
	}
	/** Subjects (newest first) for one range string: `lower..tag`
	 *  walks a release window, `tag..HEAD` walks the current lead, a
	 *  bare tag is the oldest window of a small repo. A null return
	 *  passes through untouched - the module's fail-closed law sinks
	 *  the whole payload to the ledger rather than serving a half-read
	 *  window. */
	function subjectsFor(range: string): string[] | null {
		return gitLines(['log', range, '--format=%s']);
	}
	return {
		name: 'changelog-latest',
		resolveId(id) {
			return id === VIRTUAL_ID ? RESOLVED_ID : null;
		},
		load(id) {
			if (id !== RESOLVED_ID) return null;
			const version = createRequire(path.resolve(process.cwd(), 'package.json'))(
				'./package.json'
			) as { version: string };
			const markdown = readFileSync(path.resolve(process.cwd(), 'CHANGELOG.md'), 'utf-8');
			deepenIfTagless();
			const tags = gitLines(['for-each-ref', '--format=%(refname)', 'refs/tags']);
			const payload = buildGitChangelog({
				tags: tags ?? [],
				subjectsFor,
				version: version.version,
				ledgerMarkdown: markdown,
				fallbackExtractor: extractChangelogHistory
			});
			return `export const changelogLatest = ${JSON.stringify(payload)};`;
		}
	};
}

// Get commit info — prefer Vercel env vars (reliable in Vercel builds),
// fall back to local git commands for local dev.
function getLocalGitInfo(): { sha: string; branch: string } {
	// Vercel injects these during builds; they are always accurate.
	const vercelSha = process.env.VERCEL_GIT_COMMIT_SHA;
	const vercelRef = process.env.VERCEL_GIT_COMMIT_REF;

	// Use the full 40-character SHA so it can be exactly compared with the
	// GitHub API response (also 40 chars). Short SHA (7 chars) caused a
	// false-positive update loop because `===` could never match.
	const sha = vercelSha
		? vercelSha
		: (() => {
				try {
					return execFileSync('git', ['rev-parse', 'HEAD'], {
						encoding: 'utf-8',
						stdio: ['ignore', 'pipe', 'ignore']
					}).trim();
				} catch {
					return 'unknown';
				}
			})();

	const branch = vercelRef
		? vercelRef
		: (() => {
				try {
					return execFileSync('git', ['rev-parse', '--abbrev-ref', 'HEAD'], {
						encoding: 'utf-8',
						stdio: ['ignore', 'pipe', 'ignore']
					}).trim();
				} catch {
					return 'main';
				}
			})();

	return { sha, branch };
}

const adapterOptions = process.env.VERCEL_NODE_RUNTIME
	? { runtime: process.env.VERCEL_NODE_RUNTIME }
	: {};

// Export async config function
export default function config({ mode }: { mode: string }): UserConfig {
	const commitInfo = getLocalGitInfo();
	// The application version rides a build-time constant on purpose.
	// Importing package.json for this one field inlines the whole
	// manifest - the author, the signature field, every contact URL -
	// into the client bundle as plaintext (night-netrunner-Z1).
	const appVersion = createRequire(path.resolve(process.cwd(), 'package.json'))(
		'./package.json'
	) as { version: string };

	return {
		plugins: [
			pinCryptoDeps(),
			changelogLatest(),
			sveltekit({
				// Consult https://svelte.dev/docs/kit/integrations
				// for more information about preprocessors
				preprocess: vitePreprocess(),
				adapter: adapter(adapterOptions),
				serviceWorker: {
					register: false /* We register manually for better control */
				}
			}),

			...(mode === 'analyze'
				? [
						visualizer({
							filename: '.reports/stats.html',
							template: 'treemap',
							gzipSize: true,
							brotliSize: true,
							open: false
						})
					]
				: [])
		],
		define: {
			__GIT_COMMIT_ID__: JSON.stringify(commitInfo.sha),
			__GIT_BRANCH__: JSON.stringify(commitInfo.branch),
			__BUILD_TIME__: JSON.stringify(new Date().toISOString()),
			__IS_VERCEL_DEPLOYMENT__: JSON.stringify(process.env.VERCEL === '1'),
			__APP_VERSION__: JSON.stringify(appVersion.version)
		},
		build: {
			target: 'es2022',
			minify: 'esbuild',
			sourcemap: false,
			rollupOptions: {
				// The depth-strict build law: a build that prints a warning is
				// a failed build. Every bundler warning (chunk size, plugin
				// warning) becomes a hard error, so the verdict stays binary
				// and the build output stays clean.
				onwarn(warning) {
					throw new Error(
						`build warning treated as failure (warning = failed law): ${warning.code ?? ''} ${warning.message}`
					);
				}
			},
			// 700 KB warning threshold catches real regressions early - and
			// through the onwarn law above, crossing it fails the build.
			// Known heavy lazy chunks (acceptable, under the cap):
			//   @zxcvbn-ts/language-common: ~465 KB raw / ~229 KB gzip (password dictionary)
			// These are dynamically imported only when the encryption modal opens.
			chunkSizeWarningLimit: 700
		}
	};
}
