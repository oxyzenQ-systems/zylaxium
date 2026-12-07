// SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
// SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

import { json, type RequestHandler } from '@sveltejs/kit';

/**
 * Server-side upstream check (night-res-1).
 *
 * The PWA update check used to fire two cross-origin GETs from every
 * client: raw.githubusercontent.com (package.json) and
 * api.github.com/repos/oxyzenQ-systems/zylaxium/commits/main. The commits endpoint is
 * rate-limited per IP (60 unauthenticated requests/hour), so visitors
 * behind shared egress - carrier NATs, campus networks, VPNs - were
 * regularly answered with HTTP 403 (reproduced live in the lab bench).
 * It also widened the client-side third-party contact surface the
 * privacy posture promises to keep minimal.
 *
 * This endpoint moves both reads to the server: the client calls a
 * same-origin URL that hits the Vercel edge cache first, so a whole
 * cache region amortizes one upstream fetch per freshness window instead
 * of one per visitor. The response carries the edge caching contract:
 * fresh snapshots live 300s (matching the 5-minute upstream convergence
 * window the update logic already knows), stale snapshots keep serving
 * while one background revalidation runs, and upstream failures are
 * cached briefly (30s) so a hard rate-limit cannot turn into a thundering
 * herd from every region. The timeout bounds how long a hung upstream can
 * hold the function slot.
 */
const UPSTREAM_PACKAGE_URL =
	'https://raw.githubusercontent.com/oxyzenQ-systems/zylaxium/main/package.json';
const UPSTREAM_COMMIT_URL = 'https://api.github.com/repos/oxyzenQ-systems/zylaxium/commits/main';
const UPSTREAM_TIMEOUT_MS = 4000;

const FRESH_CACHE_CONTROL = 'public, s-maxage=300, stale-while-revalidate=86400';
const DEGRADED_CACHE_CONTROL = 'public, s-maxage=30, stale-while-revalidate=120';

interface UpstreamPackage {
	version?: string;
}
interface UpstreamCommit {
	sha?: string;
}

export interface UpstreamSnapshot {
	version: string | null;
	commit: string | null;
}

function trimOrNull(value: unknown): string | null {
	return typeof value === 'string' && value.trim() ? value.trim() : null;
}

/** Read one upstream JSON body defensively: any shape surprise degrades to null. */
async function readUpstreamJson<T>(
	response: Response,
	pick: (body: T) => unknown
): Promise<string | null> {
	try {
		const body = (await response.json()) as T;
		return trimOrNull(pick(body));
	} catch {
		return null;
	}
}

export const GET: RequestHandler = async () => {
	const [packageResult, commitResult] = await Promise.allSettled([
		fetch(UPSTREAM_PACKAGE_URL, {
			signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
			headers: { accept: 'application/vnd.github+json' }
		}),
		fetch(UPSTREAM_COMMIT_URL, {
			signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
			headers: { accept: 'application/vnd.github+json' }
		})
	]);

	let version: string | null = null;
	let commit: string | null = null;

	if (packageResult.status === 'fulfilled' && packageResult.value.ok) {
		version = await readUpstreamJson<UpstreamPackage>(packageResult.value, (body) => body.version);
	}
	if (commitResult.status === 'fulfilled' && commitResult.value.ok) {
		commit = await readUpstreamJson<UpstreamCommit>(commitResult.value, (body) => body.sha);
	}

	// A snapshot is usable when at least one upstream mirror answered with
	// a real value; otherwise the edge caches the degraded answer briefly
	// and the client's existing error path takes over.
	const usable = version !== null || commit !== null;

	return json({ version, commit } satisfies UpstreamSnapshot, {
		headers: {
			'cache-control': usable ? FRESH_CACHE_CONTROL : DEGRADED_CACHE_CONTROL
		}
	});
};
