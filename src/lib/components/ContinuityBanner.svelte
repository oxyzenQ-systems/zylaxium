<!-- SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ) -->
<!-- SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial -->

<script lang="ts">
	/**
	 * ContinuityBanner (night-frontier-Z11): the continuity audit made
	 * visible. The witness chain (Z3), the keyed law (Z6), the tri-home
	 * vault consult (Z7), and the typed tombstones (Z9) all existed as
	 * provable state with no user-facing surface - "the ledger never
	 * lies" was true but silent. This banner reads the SAME audit the
	 * runtime harness proves (auditLedgerContinuity) and renders its
	 * verdict honestly: every state is nameable, nothing is alarmist,
	 * and a ledger with nothing to verify stays silent (honest silence,
	 * never a false reassurance).
	 *
	 * The banner never mutates anything: it is a pure read of the audit,
	 * refreshed when the ledger's refresh token bumps (resultsRunId)
	 * and on every mount - the {#key} hard cut of the pager remounts
	 * it per section visit.
	 */
	import { LockKeyhole, ShieldAlert, ShieldCheck, ShieldQuestion } from 'lucide-svelte';

	import { browser } from '$app/env';
	import { t as _t, localeVersion } from '#lib/i18n/index.ts';
	import { auditLedgerContinuity, type ContinuityAudit } from '#lib/utils/bmi-history.ts';

	let _rv = $derived($localeVersion);
	// Reactive t() — reading _rv creates a dependency so template {t('key')} re-runs on locale change
	function t(key: string, params?: Record<string, string | number | undefined | null>): string {
		void _rv;
		return _t(key, params);
	}

	interface Props {
		/** The ledger refresh token (resultsRunId): re-audit on save/import. */
		refreshKey?: number;
	}

	let { refreshKey = 0 }: Props = $props();

	let audit: ContinuityAudit | null = $state(null);

	$effect(() => {
		void refreshKey;
		if (!browser) return;
		let alive = true;
		void auditLedgerContinuity().then((verdict) => {
			if (alive) audit = verdict;
		});
		return () => {
			alive = false;
		};
	});

	// Honest silence: a ledger with nothing to verify shows nothing. An
	// empty ledger with no (or empty-genesis) witness, no vault evidence,
	// and no degraded seal has no verdict worth a user's attention - the
	// promise "the ledger never lies" is vacuous until a record or a
	// witness exists. Every other state renders, including the opaque
	// locked states (a dismissed unlock float leaves no other trace).
	let hidden = $derived.by(() => {
		if (audit === null) return true;
		const emptyLedger = audit.computed !== null && audit.computed.length === 0;
		const noLiveWitness = audit.sealed === null || audit.sealed.length === 0;
		if (emptyLedger && noLiveWitness && audit.vaultEvidence === null && !audit.sealDegraded) {
			return audit.state === 'ok' || audit.state === 'unanchored';
		}
		return false;
	});

	let tone = $derived.by(() => {
		if (audit === null) return 'opaque';
		switch (audit.state) {
			case 'ok':
				return 'ok';
			case 'violated':
				return 'violated';
			case 'unanchored':
				return 'unanchored';
			default:
				return 'opaque';
		}
	});

	let title = $derived.by(() => {
		if (audit === null) return '';
		switch (audit.state) {
			case 'ok':
				return t('continuity.verified');
			case 'violated':
				return t('continuity.violated');
			case 'unanchored':
				return t('continuity.unanchored');
			case 'sealed-opaque':
				return t('continuity.sealed_title');
			default:
				return t('continuity.locked_title');
		}
	});

	let detail = $derived.by(() => {
		if (audit === null) return '';
		switch (audit.state) {
			case 'ok':
				return t('continuity.verified_detail', { n: audit.computed?.length ?? 0 });
			case 'violated':
				return t('continuity.violated_detail');
			case 'unanchored':
				if (audit.vaultEvidence === null) return t('continuity.unanchored_detail');
				return audit.vaultEvidence.agreesWithRecords
					? t('continuity.unanchored_vault_agrees')
					: t('continuity.unanchored_vault_disagrees');
			case 'sealed-opaque':
				return t('continuity.sealed_detail');
			default:
				return t('continuity.locked_detail');
		}
	});
</script>

{#if !hidden}
	<div class="continuity-banner gauge-container tone-{tone}" role="status">
		<span class="continuity-icon" aria-hidden="true">
			{#if tone === 'ok'}
				<ShieldCheck size={20} strokeWidth={1.75} />
			{:else if tone === 'violated'}
				<ShieldAlert size={20} strokeWidth={1.75} />
			{:else if tone === 'unanchored'}
				<ShieldQuestion size={20} strokeWidth={1.75} />
			{:else}
				<LockKeyhole size={20} strokeWidth={1.75} />
			{/if}
		</span>
		<div class="continuity-text">
			<span class="continuity-title">{title}</span>
			<span class="continuity-detail">{detail}</span>
			{#if audit?.sealDegraded && audit.state === 'unanchored'}
				<span class="continuity-note">{t('continuity.seal_degraded')}</span>
			{/if}
		</div>
	</div>
{/if}

<style>
	.continuity-banner {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.75rem;
		background: var(--sd-80);
		border: 1px solid var(--sg-16);
		border-radius: var(--radius-lg);
		padding: 0.875rem 1rem;
	}

	.continuity-banner.tone-ok {
		border-color: var(--cat-green-30);
		background: linear-gradient(180deg, var(--sd-80), var(--cat-green-15));
	}

	.continuity-banner.tone-violated {
		border-color: var(--cat-red-30);
		background: linear-gradient(180deg, var(--sd-80), var(--cat-red-15));
	}

	.continuity-banner.tone-unanchored {
		border-color: var(--cat-yellow-30);
		background: linear-gradient(180deg, var(--sd-80), rgba(255, 214, 0, 0.12));
	}

	.continuity-banner.tone-opaque {
		opacity: 0.88;
	}

	.continuity-icon {
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		color: var(--slate-400-solid);
	}

	.continuity-banner.tone-ok .continuity-icon {
		color: var(--cat-green-90);
	}

	.continuity-banner.tone-violated .continuity-icon {
		color: var(--cat-red-90);
	}

	.continuity-banner.tone-unanchored .continuity-icon {
		color: var(--cat-yellow-40);
	}

	.continuity-text {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		min-width: 0;
		text-align: center;
	}

	.continuity-title {
		font-size: var(--text-base);
		font-weight: 600;
		color: var(--zylaxium-white);
		letter-spacing: 0.02em;
	}

	.continuity-detail {
		font-size: var(--text-sm);
		line-height: 1.5;
		color: var(--slate-400-solid);
	}

	.continuity-note {
		font-size: var(--text-sm);
		line-height: 1.5;
		color: var(--slate-400-solid);
	}

	.continuity-banner.tone-unanchored .continuity-note {
		color: var(--cat-yellow-40);
	}
</style>
