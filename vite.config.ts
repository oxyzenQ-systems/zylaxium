// SPDX-FileCopyrightText: 2025-2027 rezky_nightky (oxyzenQ)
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
import {
	buildGitChangelog,
	devSeatTagRefs,
	gitCommitArgs,
	type GitCommit,
	parseCommitLines,
	prepareGitHistory
} from './src/lib/utils/git-changelog.ts';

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
 * (night-cafe-6, rebuilt night-mclaren-720s, reshaped
 * night-cybermaster-3). The panel used to read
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
 * Git is read by both seats, each with its own law (the
 * night-cybermaster-3 reshape, its zero-tags heal): the production
 * build refreshes every tag and unshallows shallow checkouts before
 * resolving (a partial tag list is not considered complete), while
 * the hot dev server reads the local tag refs read-only - no fetch,
 * no unshallow, a dev server never mutates a checkout that carries
 * its tags. The zero-tags checkout (the owner's bootstrap clone
 * shape, --depth=1 --single-branch --no-tags) borrows the production
 * seat's refresh once through devSeatTagRefs, because the one-write
 * ledger holds no sections to fall back to - the read-only law
 * alone served the empty panel on a fully tagged repository. Any
 * range the checkout cannot resolve fails closed to the ledger, the
 * module's own law. A refresh whose origin cannot serve it (the
 * Vercel build container's shallow checkout rides clone credentials
 * that die before the build reads git) retries once through the
 * repository's own anonymous https URL - a public repository's
 * mirror. The history builder falls back to CHANGELOG.md if the
 * checkout still cannot provide the full window, and a build that
 * serves no window says so in the build log - the empty panel never
 * renders silently again.
 */
function changelogLatest(): Plugin {
	const VIRTUAL_ID = 'virtual:changelog-latest';
	const RESOLVED_ID = '\0' + VIRTUAL_ID;
	let buildCommand = false;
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
	/** Commits (newest first) for one range string: `lower..tag`
	 *  walks a release window, `tag..HEAD` walks the current lead, a
	 *  bare tag is the oldest window of a small repo. A null return
	 *  passes through untouched - the module's fail-closed law sinks
	 *  the whole payload to the ledger rather than serving a half-read
	 *  window. */
	function commitsFor(range: string): GitCommit[] | null {
		const lines = gitLines(gitCommitArgs(range));
		return lines === null ? null : parseCommitLines(lines);
	}
	return {
		name: 'changelog-latest',
		configResolved(config) {
			buildCommand = config.command === 'build';
		},
		resolveId(id) {
			return id === VIRTUAL_ID ? RESOLVED_ID : null;
		},
		load(id) {
			if (id !== RESOLVED_ID) return null;
			const manifest = createRequire(path.resolve(process.cwd(), 'package.json'))(
				'./package.json'
			) as { version: string; repository?: { url?: string } };
			const markdown = readFileSync(path.resolve(process.cwd(), 'CHANGELOG.md'), 'utf-8');
			// The public mirror a failed origin refresh retries through
			// (prepareGitHistory): the manifest's own repository URL, the
			// anonymous https form a public repository always serves.
			const publicRemote = manifest.repository?.url?.startsWith('git+https://')
				? manifest.repository.url.slice('git+'.length)
				: undefined;
			// The production build refreshes every tag and unshallows
			// shallow checkouts before reading; the dev server reads the
			// local tag refs read-only while the checkout carries its
			// tags, and a checkout with no tags at all (the bootstrap
			// clone shape) borrows the same refresh once through
			// devSeatTagRefs - the one-write ledger has no sections to
			// serve otherwise. Any range the checkout cannot resolve
			// fails closed to the ledger, the module's own law.
			const tags = buildCommand
				? (prepareGitHistory(gitLines, publicRemote) ?? [])
				: (devSeatTagRefs(gitLines, publicRemote) ?? []);
			const payload = buildGitChangelog({
				tags: tags ?? [],
				commitsFor,
				version: manifest.version,
				ledgerMarkdown: markdown,
				fallbackExtractor: extractChangelogHistory
			});
			// The honest build log: the window reads the git tag truth,
			// so a build that serves none of it says so. The silent empty
			// panel shipped twice (the dev seat, the Vercel origin) - it
			// is a defect class, not a state to render quietly.
			if (buildCommand && payload.history.length === 0) {
				console.warn(
					`[changelog-latest] no release history served: ${tags.length} tag refs in the checkout after the refresh - the panel reads the last ten v* tags (vite.config.ts)`
				);
			}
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

// Vercel functions must use the supported runtime even when the dashboard
// has a different default. Deno can run local tooling, while Vercel builds
// run under Node.js.
if (!('Deno' in globalThis) && process.versions.node.split('.')[0] !== '24') {
	throw new Error('zylaxium requires Node.js 24.x for Node builds');
}
if (process.env.VERCEL_NODE_RUNTIME && process.env.VERCEL_NODE_RUNTIME !== 'nodejs24.x') {
	throw new Error('VERCEL_NODE_RUNTIME must be nodejs24.x');
}
const adapterOptions = { runtime: 'nodejs24.x' as const };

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
