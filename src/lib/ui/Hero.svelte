<!-- SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ) -->
<!-- SPDX-License-Identifier: AGPL-3.0-only OR Commercial -->

<script lang="ts">
	import { Activity, Gem, Target } from 'lucide-svelte';
	import { t as _t, localeVersion } from '#lib/i18n/index.ts';
	import { getAppVersionDisplay } from '#lib/utils/app-version.ts';
	let _rv = $derived($localeVersion);
	// Reactive t() — reading _rv creates a dependency so template {t('key')} re-runs on locale change
	function t(key: string, params?: Record<string, string | number | undefined | null>): string {
		void _rv;
		return _t(key, params);
	}
	const appVersionTag = `v${getAppVersionDisplay()}`;
</script>

<header class="hero-section">
	<div class="hero-background"></div>

	<div class="hero-content">
		<div class="hero-avatar" aria-hidden="true">
			<!-- night-engrave-1: DPR-correct srcset over the master asset set.
             Every slot serves a real-width file so the browser always picks
             the smallest asset that still covers the layout size at the
             current device pixel ratio - crisp at 1x/2x/3x without paying
             the full 512px cost on every viewport. -->
			<img
				src="/assets/bmi-logo-masters-256.png"
				srcset="/assets/bmi-logo-masters-128.png 128w,
                /assets/bmi-logo-masters-192.png 192w,
                /assets/bmi-logo-masters-256.png 256w,
                /assets/bmi-logo-masters-512.png 512w"
				sizes="(max-width: 360px) 64px, (max-width: 640px) 92px, 108px"
				alt="BMI Logo"
				width="256"
				height="256"
				fetchpriority="high"
				decoding="async"
			/>
		</div>

		<h1 class="hero-title">
			<span class="title-gradient">{t('hero.title')}</span>
		</h1>

		<p class="hero-subtitle">
			{t('hero.subtitle')}
		</p>

		<div class="hero-features">
			<div class="feature">
				<Target class="Target" />
				<span>{t('hero.feature1')}</span>
			</div>
			<div class="feature">
				<Activity class="Activity" />
				<span>{t('hero.feature2')}</span>
			</div>
			<div class="feature">
				<Gem class="Gem" />
				<span>{t('hero.feature3')}</span>
			</div>
		</div>

		<div class="hero-bottom">
			<p class="hero-bottom-text">
				{t('hero.edition', { version: appVersionTag })}
			</p>
		</div>
	</div>

	<!-- End of hero content -->
</header>

<style>
	/* Night-res-1: the entrance is pure CSS so the hero paints with the
           HTML instead of waiting for hydration. The old JS gate held the whole
           hero at opacity: 0 until onMount + rAF, which on a cold mobile load
           left only the pager tab as the visible (and therefore LCP) content.
           A CSS animation reaches the same 0.8s fade-up without that gate. */
	.hero-content {
		animation: hero-enter 0.8s var(--easing-material) both;
	}

	@keyframes hero-enter {
		from {
			opacity: 0;
			transform: translateY(20px);
		}

		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	/* Reduced motion support */
	@media (prefers-reduced-motion: reduce) {
		.hero-content {
			animation: none;
		}
	}
</style>
