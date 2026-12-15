// SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
// SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

// night-frontier-Z11 - the continuity banner rendering battery.
//
// The banner is a pure read of auditLedgerContinuity(): every audit
// state must render its honest text and tone, the opaque locked states
// stay visible (a dismissed unlock float leaves no other trace), and
// the honest-silence law holds - a ledger with nothing to verify
// renders nothing at all, the same absence of claim a fresh device
// deserves.

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/svelte';
import ContinuityBanner from '../ContinuityBanner.svelte';
import { auditLedgerContinuity, type ContinuityAudit } from '#lib/utils/bmi-history.ts';

vi.mock('#lib/utils/bmi-history.ts', () => ({
	auditLedgerContinuity: vi.fn()
}));

const auditMock = vi.mocked(auditLedgerContinuity);

function verdict(partial: Partial<ContinuityAudit>): ContinuityAudit {
	return {
		state: 'ok',
		sealed: { head: 'a', length: 3 },
		computed: { head: 'a', length: 3 },
		vaultEvidence: null,
		sealDegraded: false,
		...partial
	};
}

beforeEach(() => {
	auditMock.mockReset();
});

describe('ContinuityBanner state rendering (night-frontier-Z11)', () => {
	it('renders the verified verdict with the record count', async () => {
		auditMock.mockResolvedValue(verdict({}));
		render(ContinuityBanner);
		await screen.findByText('Continuity verified');
		expect(screen.getByText(/3 record\(s\) attested/)).toBeInTheDocument();
		expect(document.querySelector('.continuity-banner')?.classList.contains('tone-ok')).toBe(true);
	});

	it('renders the violated verdict in the violated tone', async () => {
		auditMock.mockResolvedValue(verdict({ state: 'violated', sealed: { head: 'x', length: 3 } }));
		render(ContinuityBanner);
		await screen.findByText('History changed outside the app');
		expect(screen.getByText(/froze the evidence/)).toBeInTheDocument();
		expect(document.querySelector('.continuity-banner')?.classList.contains('tone-violated')).toBe(
			true
		);
	});

	it('renders the unanchored verdict with the next-save detail', async () => {
		auditMock.mockResolvedValue(
			verdict({ state: 'unanchored', sealed: null, computed: { head: 'b', length: 2 } })
		);
		render(ContinuityBanner);
		await screen.findByText('Continuity witness not anchored');
		expect(screen.getByText('The next legitimate save anchors the ledger.')).toBeInTheDocument();
	});

	it('renders the vault agreement when the second home can vouch', async () => {
		auditMock.mockResolvedValue(
			verdict({
				state: 'unanchored',
				sealed: null,
				computed: { head: 'b', length: 2 },
				vaultEvidence: { head: 'b', length: 2, agreesWithRecords: true }
			})
		);
		render(ContinuityBanner);
		await screen.findByText('Continuity witness not anchored');
		expect(screen.getByText(/vault backup vouches for these records/)).toBeInTheDocument();
	});

	it('renders the vault disagreement as the recover-deliberately edge', async () => {
		auditMock.mockResolvedValue(
			verdict({
				state: 'unanchored',
				sealed: null,
				computed: { head: 'c', length: 2 },
				vaultEvidence: { head: 'd', length: 2, agreesWithRecords: false }
			})
		);
		render(ContinuityBanner);
		await screen.findByText('Continuity witness not anchored');
		expect(screen.getByText(/vault backup disagrees/)).toBeInTheDocument();
	});

	it('names the typed seal-degradation beside the unanchored state', async () => {
		auditMock.mockResolvedValue(
			verdict({
				state: 'unanchored',
				sealed: null,
				computed: { head: 'e', length: 2 },
				sealDegraded: true
			})
		);
		render(ContinuityBanner);
		await screen.findByText('Continuity witness not anchored');
		expect(screen.getByText(/degraded, not silent/)).toBeInTheDocument();
	});

	it('renders the sealed-opaque state (the locked sealed ledger)', async () => {
		auditMock.mockResolvedValue(
			verdict({
				state: 'sealed-opaque',
				sealed: null,
				computed: null,
				vaultEvidence: null,
				sealDegraded: false
			})
		);
		render(ContinuityBanner);
		await screen.findByText('Ledger sealed');
		expect(screen.getByText(/Unlock the ledger to verify/)).toBeInTheDocument();
		expect(document.querySelector('.continuity-banner')?.classList.contains('tone-opaque')).toBe(
			true
		);
	});

	it('renders the witness-opaque state (the keyed witness under lock)', async () => {
		auditMock.mockResolvedValue(
			verdict({ state: 'witness-opaque', sealed: { head: 'f', length: 2, mode: 'keyed', kf: 'k' } })
		);
		render(ContinuityBanner);
		await screen.findByText('Witness locked');
		expect(screen.getByText(/needs the passphrase to attest/)).toBeInTheDocument();
	});
});

describe('ContinuityBanner honest silence (night-frontier-Z11)', () => {
	it('renders nothing while the audit is in flight', () => {
		auditMock.mockReturnValue(new Promise<ContinuityAudit>(() => {}));
		render(ContinuityBanner);
		expect(document.querySelector('.continuity-banner')).toBeNull();
	});

	it('renders nothing for a fresh device (empty ledger, no witness, no vault)', async () => {
		auditMock.mockResolvedValue(
			verdict({
				state: 'unanchored',
				sealed: null,
				computed: { head: 'genesis', length: 0 },
				vaultEvidence: null,
				sealDegraded: false
			})
		);
		render(ContinuityBanner);
		await vi.waitFor(() => expect(auditMock).toHaveBeenCalled());
		expect(document.querySelector('.continuity-banner')).toBeNull();
	});

	it('renders nothing for a cleared ledger (empty but verified, the genesis witness)', async () => {
		auditMock.mockResolvedValue(
			verdict({
				state: 'ok',
				sealed: { head: 'genesis', length: 0 },
				computed: { head: 'genesis', length: 0 }
			})
		);
		render(ContinuityBanner);
		await vi.waitFor(() => expect(auditMock).toHaveBeenCalled());
		expect(document.querySelector('.continuity-banner')).toBeNull();
	});

	it('renders a truncation-to-zero violation (an empty ledger against a live witness)', async () => {
		auditMock.mockResolvedValue(
			verdict({
				state: 'violated',
				sealed: { head: 'g', length: 5 },
				computed: { head: 'genesis', length: 0 }
			})
		);
		render(ContinuityBanner);
		await screen.findByText('History changed outside the app');
	});
});

describe('ContinuityBanner reads the real audit (night-frontier-Z11)', () => {
	it('calls auditLedgerContinuity on mount', () => {
		auditMock.mockResolvedValue(verdict({}));
		render(ContinuityBanner);
		expect(auditMock).toHaveBeenCalledTimes(1);
	});
});
