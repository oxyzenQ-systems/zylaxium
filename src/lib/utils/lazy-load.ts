// SPDX-FileCopyrightText: 2025-2027 rezky_nightky (oxyzenQ)
// SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

/**
 * Generic lazy-loader for Svelte 5 dynamic component imports.
 *
 * Eliminates the repetitive ensureXxx() boilerplate in +page.svelte
 * by providing a factory that manages the import promise deduplication,
 * component caching, and null-guard pattern.
 *
 * Usage:
 *   const { ensure, component } = createLazyLoader({
 *     importer: () => import('#lib/components/Foo.svelte'),
 *     onLoad: (comp) => { FooComponent = comp; }  // bridges to Svelte 5 $state
 *   });
 *   // In $effect:
 *   await ensure();
 *   // In template:
 *   {#if FooComponent} <FooComponent /> {/if}
 */

import { browser } from '$app/env';
import { warnDev } from './warn-dev';

interface LazyLoaderOptions<T> {
	/** Dynamic import function returning the module */
	importer: () => Promise<{ default: T }>;
	/** Skip loading on server (default: true) */
	ssrDisabled?: boolean;
	/**
	 * Callback invoked when the component is loaded.
	 * Use this to bridge the loaded component into a Svelte 5 `$state` variable.
	 */
	onLoad?: (component: T) => void;
}

interface LazyLoaderResult<T> {
	/** Triggers the import if not already loaded. Returns resolved promise. */
	ensure: () => Promise<void>;
	/** The loaded component (null until ensure() resolves) */
	component: { value: T | null };
	/** Schedules the same ensure() during browser idle (night-res-1). */
	prewarmOnIdle: () => void;
}

/**
 * Creates a reusable lazy-loader for a single component.
 *
 * @param opts.importer - Dynamic `import()` that returns `{ default: Component }`
 * @param opts.ssrDisabled - Whether to skip on server-side rendering (default true)
 * @returns Object with `ensure()` function and reactive `component` ref
 */
export function createLazyLoader<T>(opts: LazyLoaderOptions<T>): LazyLoaderResult<T> {
	const { importer, ssrDisabled = true, onLoad } = opts;

	let loaded: T | null = null;
	let pending: Promise<void> | null = null;

	const ref: { value: T | null } = { value: null };

	function ensure(): Promise<void> {
		if (ssrDisabled && !browser) return Promise.resolve();
		if (loaded) {
			ref.value = loaded;
			return Promise.resolve();
		}
		if (!pending) {
			pending = importer()
				.then((mod) => {
					loaded = mod.default;
					ref.value = loaded;
					if (onLoad) onLoad(loaded);
				})
				.catch((err) => {
					// A failed chunk import degrades with a dev warning,
					// never an unhandled rejection (night-oQs-1): the
					// finally below resets pending, so the next ensure()
					// retries the import instead of parking the section.
					warnDev('lazy-load', 'ensure', 'dynamic import failed; retrying on next ensure', err);
				})
				.finally(() => {
					pending = null;
				});
		}
		return pending;
	}

	return {
		ensure,
		component: ref,
		/** Prewarms this chunk on idle (night-res-1): see prefetchOnIdle. */
		prewarmOnIdle: () => prefetchOnIdle(ensure)
	};
}

/**
 * Creates a paired lazy-loader that loads two components together.
 * Useful when form + results, or gauge + chart are always loaded as a pair.
 */
export function createPairedLazyLoader<A, B>(
	importA: () => Promise<{ default: A }>,
	importB: () => Promise<{ default: B }>,
	onLoadA?: (component: A) => void,
	onLoadB?: (component: B) => void
): {
	ensure: () => Promise<void>;
	componentA: { value: A | null };
	componentB: { value: B | null };
	prewarmOnIdle: () => void;
} {
	let loadedA: A | null = null;
	let loadedB: B | null = null;
	let pending: Promise<void> | null = null;

	const refA: { value: A | null } = { value: null };
	const refB: { value: B | null } = { value: null };

	function ensure(): Promise<void> {
		if (!browser) return Promise.resolve();
		if (loadedA && loadedB) {
			refA.value = loadedA;
			refB.value = loadedB;
			return Promise.resolve();
		}
		if (!pending) {
			pending = Promise.all([importA(), importB()])
				.then(([modA, modB]) => {
					loadedA = modA.default;
					loadedB = modB.default;
					refA.value = loadedA;
					refB.value = loadedB;
					if (onLoadA) onLoadA(loadedA);
					if (onLoadB) onLoadB(loadedB);
				})
				.finally(() => {
					pending = null;
				});
		}
		return pending;
	}

	return {
		ensure,
		componentA: refA,
		componentB: refB,
		/** Prewarms both chunks on idle (night-res-1): see prefetchOnIdle. */
		prewarmOnIdle: () => prefetchOnIdle(ensure)
	};
}

/**
 * Prewarms a lazy chunk while the browser is idle (night-res-1).
 *
 * The first navigation to a lazily-loaded section pays the dynamic
 * import twice over: the chunk fetch AND the module compile/execute,
 * both inside the interaction window - the field INP drag the Vercel
 * data pointed at (the lab bench measured 6 chunk requests firing on
 * the first calculator tap, 329ms tap-to-form on a throttled mobile
 * profile). Running the same ensure() during idle moves both costs
 * ahead of the interaction: the tap then only mounts.
 *
 * Guardrails: browser-only (a server render has no idle window);
 * data-saver users keep the on-demand path (their metered bytes are
 * the point of lazy loading); the idle callback carries a timeout so
 * a permanently busy main thread cannot starve the prewarm forever;
 * and a failed prewarm stays silent - the activation effect's ensure()
 * remains the source of truth and retries on the spot.
 */
export function prefetchOnIdle(ensure: () => Promise<void>): void {
	if (!browser) return;
	const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
	if (connection?.saveData) return;

	const warm = () => {
		void ensure().catch(() => {
			// Silent by design: the activation path re-ensures on demand.
		});
	};

	if ('requestIdleCallback' in window) {
		requestIdleCallback(warm, { timeout: 3000 });
	} else {
		// No idle API: fall back to a post-load timer, still off the
		// critical path.
		setTimeout(warm, 2000);
	}
}
