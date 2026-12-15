// SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
// SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

/**
 * The ledger chain tamper theorem (night-frontier-Z11, the for-all
 * tier).
 *
 * Law: the chain head binds the LOGICAL ledger and nothing else, for
 * EVERY tamper in the stated finite domain, in BOTH attestation modes,
 * with the checkpoint cache sound on every path:
 *   (1) identity: a ledger recomputed cold, through a pristine-primed
 *       cache (the divergence path), and warm (the reuse path) always
 *       equals an INDEPENDENT reference chain - raw WebCrypto
 *       SHA-256 for the plain links, raw WebCrypto HMAC-SHA-256 for
 *       the keyed links, while the module under test runs the noble
 *       implementation - two independent crypto implementations
 *       agreeing on every case is the identity proof, so the cache can
 *       never bless records it did not re-verify;
 *   (2) the two-directional tamper law: a change that alters the
 *       canonical ledger (a field edit, a truncation, a replay, a
 *       foreign insertion, an equal-timestamp swap) MUST flip the
 *       head; a change that does not (a reordering of
 *       distinct-timestamp records, a same-value rewrite) MUST NOT;
 *   (3) the genesis: the empty ledger is the public seed digest in
 *       both modes, and length always equals the record count.
 *
 * The stated finite domain: every single-field edit (every record x
 * every field x the adversarial corpus for that field, including
 * same-value no-ops and timestamp-equalizing edits), every truncation
 * index, every permutation of the stored order (N <= 4), every replay
 * (record x insertion position), every foreign insertion (hostile
 * corpus x position), the equal-timestamp swap family, and the
 * stride-boundary window (a 130-record ledger tampered at every
 * position around the checkpoint stride, the stride read from the
 * engine itself). Plain and keyed modes are both quantified over the
 * whole domain: the theorem is mode-symmetric by construction.
 */

// @vitest-environment node

import { describe, expect, it } from 'vitest';
import { hmac as nobleHmac } from '@noble/hashes/hmac.js';
import { sha256 as nobleSha256 } from '@noble/hashes/sha2.js';
import {
	_checkpointStrideForTesting,
	_resetChainCacheForTesting,
	canonicalRecordJson,
	computeChainSync,
	ledgerGenesisHex
} from '../src/lib/utils/ledger-chain';
import type { WitnessMac } from '../src/lib/utils/witness-key';
import type { BmiRecord } from '../src/lib/types/bmi-record';

// ── The independent reference (raw WebCrypto) ──

const GENESIS_SEED = 'bmi-stellar-ledger-v4-genesis';
const KEY_SEED = new TextEncoder().encode('proof-tier-witness-mac-v1');
const KEY_FINGERPRINT = 'proof-tier-fingerprint';

function toHex(bytes: Uint8Array): string {
	let out = '';
	for (const b of bytes) out += b.toString(16).padStart(2, '0');
	return out;
}

async function sha256Hex(input: string): Promise<string> {
	const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
	return toHex(new Uint8Array(digest));
}

/** The keyed-mode MAC the engine consumes: noble HMAC-SHA-256, the
 * byte-identical library the app's witness fallback runs. */
const mac: WitnessMac = (msg: Uint8Array): Uint8Array => nobleHmac(nobleSha256, KEY_SEED, msg);

let hmacKeyPromise: Promise<CryptoKey> | null = null;
function webcryptoHmacKey(): Promise<CryptoKey> {
	hmacKeyPromise ??= crypto.subtle.importKey(
		'raw',
		KEY_SEED,
		{ name: 'HMAC', hash: 'SHA-256' },
		false,
		['sign']
	);
	return hmacKeyPromise;
}

/** The harness-side canonical form: fixed key order, age omitted when
 * undefined - the serialization law, recomputed independently. */
function refCanonical(record: BmiRecord): string {
	return JSON.stringify({
		timestamp: record.timestamp,
		bmi: record.bmi,
		height: record.height,
		weight: record.weight,
		age: record.age
	});
}

/** The logical ledger: canonical records in ascending stable order. */
function logicalLedger(records: BmiRecord[]): string {
	return JSON.stringify(
		[...records].sort((a, b) => a.timestamp - b.timestamp).map((r) => refCanonical(r))
	);
}

async function refChain(
	records: BmiRecord[],
	mode: 'plain' | 'keyed'
): Promise<{ head: string; length: number }> {
	const ordered = [...records].sort((a, b) => a.timestamp - b.timestamp);
	let link = await sha256Hex(GENESIS_SEED);
	for (const record of ordered) {
		const input = `${link}:${refCanonical(record)}`;
		if (mode === 'keyed') {
			const key = await webcryptoHmacKey();
			link = toHex(
				new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(input)))
			);
		} else {
			link = await sha256Hex(input);
		}
	}
	return { head: link, length: ordered.length };
}

// ── The stated finite domain ──

const FIELD_CORPORA: Record<'timestamp' | 'bmi' | 'height' | 'weight' | 'age', number[]> = {
	// 1000 and 2000 equal other base records' timestamps on purpose: the
	// equal-timestamp edge is part of the edit domain, not a special case.
	timestamp: [0, 1, 1000, 2000, 4_102_444_799_999],
	bmi: [18.49, 18.5, 22, 24.99, 25, 29.99, 30, 1000],
	height: [30, 120.5, 175, 250.99],
	weight: [2, 30.5, 70, 635.29],
	age: [10, 20, 45, 120]
};

const RECORD_A: BmiRecord = { timestamp: 1000, bmi: 18.5, height: 175, weight: 70, age: 30 };
const RECORD_B: BmiRecord = { timestamp: 2000, bmi: 25, height: 180.5, weight: 81.2 };
const RECORD_C: BmiRecord = { timestamp: 3000, bmi: 30, height: 160, weight: 99.9, age: 45 };
const RECORD_D: BmiRecord = { timestamp: 4000, bmi: 22, height: 200, weight: 120, age: undefined };

const BASES: BmiRecord[][] = [
	[RECORD_A],
	[RECORD_A, RECORD_B],
	[RECORD_A, RECORD_B, RECORD_C],
	[RECORD_A, RECORD_B, RECORD_C, RECORD_D]
];

// The equal-timestamp family: two records sharing a timestamp whose
// swap the stable sort must keep VISIBLE (same key, different content).
const RECORD_X: BmiRecord = { timestamp: 5000, bmi: 20, height: 170, weight: 65, age: 25 };
const RECORD_Y: BmiRecord = { timestamp: 5000, bmi: 21, height: 171, weight: 66, age: 26 };

// The hostile foreign corpus: a same-timestamp near-miss, an EXACT
// duplicate of A (a replay by insertion), and a brand-new record.
const FOREIGN: BmiRecord[] = [
	{ timestamp: 1000, bmi: 19.9, height: 175, weight: 70, age: 30 },
	{ ...RECORD_A },
	{ timestamp: 6000, bmi: 40, height: 140, weight: 50 }
];

/** Every permutation of a small array (N <= 4: at most 24 rows). */
function permutations(records: BmiRecord[]): BmiRecord[][] {
	if (records.length <= 1) return [[...records]];
	const out: BmiRecord[][] = [];
	for (let i = 0; i < records.length; i++) {
		const rest = [...records.slice(0, i), ...records.slice(i + 1)];
		for (const tail of permutations(rest)) out.push([records[i], ...tail]);
	}
	return out;
}

function editField(
	base: BmiRecord[],
	index: number,
	field: 'timestamp' | 'bmi' | 'height' | 'weight' | 'age',
	value: number
): BmiRecord[] {
	return base.map((record, i) =>
		i === index ? ({ ...record, [field]: value } as BmiRecord) : record
	);
}

// ── The case engine: identity on every cache path + the tamper law ──

interface CaseStats {
	identity: number;
	flipped: number;
	noOp: number;
}

/**
 * Prove one tamper case: the tampered ledger recomputed through all
 * three cache states (cold, pristine-primed divergence, warm reuse)
 * equals the independent reference in BOTH modes, and the head flipped
 * exactly when the canonical ledger changed.
 */
async function proveCase(
	label: string,
	pristine: BmiRecord[],
	tampered: BmiRecord[],
	pristineHead: string,
	stats: CaseStats
): Promise<void> {
	for (const mode of ['plain', 'keyed'] as const) {
		const reference = await refChain(tampered, mode);
		// Cold: an empty cache must reproduce the reference.
		_resetChainCacheForTesting();
		const cold = computeChainSync(tampered, mode, mode === 'keyed' ? mac : null, KEY_FINGERPRINT);
		expect(cold.head, `${label} [${mode}] cold head`).toBe(reference.head);
		expect(cold.length, `${label} [${mode}] cold length`).toBe(reference.length);
		// Divergence: a cache primed with the PRISTINE digests must detect
		// the change and rechain - never bless unverified records.
		computeChainSync(pristine, mode, mode === 'keyed' ? mac : null, KEY_FINGERPRINT);
		const diverged = computeChainSync(
			tampered,
			mode,
			mode === 'keyed' ? mac : null,
			KEY_FINGERPRINT
		);
		expect(diverged.head, `${label} [${mode}] primed-cache head`).toBe(reference.head);
		// Warm reuse: the cache the tampered compute just wrote must
		// reproduce the same head.
		const warm = computeChainSync(tampered, mode, mode === 'keyed' ? mac : null, KEY_FINGERPRINT);
		expect(warm.head, `${label} [${mode}] warm head`).toBe(reference.head);
		stats.identity += 3;
	}
	// The two-directional law (both modes share the canonical order, so
	// the plain head decides the direction for both).
	_resetChainCacheForTesting();
	const plain = computeChainSync(tampered, 'plain', null, null);
	if (logicalLedger(pristine) === logicalLedger(tampered)) {
		expect(plain.head, `${label} no-op must not flip the head`).toBe(pristineHead);
		stats.noOp++;
	} else {
		expect(plain.head, `${label} tamper must flip the head`).not.toBe(pristineHead);
		stats.flipped++;
	}
}

describe('the ledger chain tamper theorem (for-all over the stated domain)', () => {
	const stats: CaseStats = { identity: 0, flipped: 0, noOp: 0 };

	it('pins the genesis law in both modes', async () => {
		const refGenesis = await sha256Hex(GENESIS_SEED);
		expect(ledgerGenesisHex()).toBe(refGenesis);
		for (const mode of ['plain', 'keyed'] as const) {
			_resetChainCacheForTesting();
			const empty = computeChainSync([], mode, mode === 'keyed' ? mac : null, KEY_FINGERPRINT);
			expect(empty.head, `${mode} empty head`).toBe(refGenesis);
			expect(empty.length, `${mode} empty length`).toBe(0);
		}
	});

	it('pins the canonical serialization for every corpus record', () => {
		const corpusRecords: BmiRecord[] = [
			RECORD_A,
			RECORD_B,
			RECORD_C,
			RECORD_D,
			RECORD_X,
			RECORD_Y,
			...FOREIGN
		];
		for (const value of FIELD_CORPORA.timestamp)
			corpusRecords.push({ ...RECORD_A, timestamp: value });
		for (const value of FIELD_CORPORA.bmi) corpusRecords.push({ ...RECORD_A, bmi: value });
		for (const value of FIELD_CORPORA.height) corpusRecords.push({ ...RECORD_A, height: value });
		for (const value of FIELD_CORPORA.weight) corpusRecords.push({ ...RECORD_A, weight: value });
		for (const value of FIELD_CORPORA.age) corpusRecords.push({ ...RECORD_A, age: value });
		for (const record of corpusRecords) {
			expect(canonicalRecordJson(record), `canonical ${refCanonical(record)}`).toBe(
				refCanonical(record)
			);
		}
		// An absent age and an explicit undefined age are the same bytes.
		expect(canonicalRecordJson({ ...RECORD_D, age: undefined })).toBe(
			canonicalRecordJson({ timestamp: 4000, bmi: 22, height: 200, weight: 120 })
		);
	});

	it('every single-field edit, truncation, permutation, replay, and foreign insertion', async () => {
		for (const base of BASES) {
			const pristineHead = (await refChain(base, 'plain')).head;
			// Identity: the pristine ledger itself, all cache paths.
			await proveCase(`identity[${String(base.length)}]`, base, [...base], pristineHead, stats);

			// Every single-field edit (every record x field x corpus value).
			for (let i = 0; i < base.length; i++) {
				for (const field of Object.keys(FIELD_CORPORA) as Array<keyof typeof FIELD_CORPORA>) {
					for (const value of FIELD_CORPORA[field]) {
						await proveCase(
							`edit[${String(base.length)}].${String(i)}.${field}=${String(value)}`,
							base,
							editField(base, i, field, value),
							pristineHead,
							stats
						);
					}
				}
			}

			// Every truncation index.
			for (let i = 0; i < base.length; i++) {
				await proveCase(
					`truncate[${String(base.length)}].${String(i)}`,
					base,
					base.filter((_, idx) => idx !== i),
					pristineHead,
					stats
				);
			}

			// Every permutation of the stored order.
			for (const perm of permutations(base)) {
				await proveCase(`permute[${String(base.length)}]`, base, perm, pristineHead, stats);
			}

			// Every replay: record i re-inserted at every position.
			for (let i = 0; i < base.length; i++) {
				for (let p = 0; p <= base.length; p++) {
					const replayed = [...base];
					replayed.splice(p, 0, { ...base[i] });
					await proveCase(
						`replay[${String(base.length)}].${String(i)}@${String(p)}`,
						base,
						replayed,
						pristineHead,
						stats
					);
				}
			}

			// Every foreign insertion at every position.
			for (let f = 0; f < FOREIGN.length; f++) {
				for (let p = 0; p <= base.length; p++) {
					const inserted = [...base];
					inserted.splice(p, 0, { ...FOREIGN[f] });
					await proveCase(
						`foreign[${String(base.length)}].${String(f)}@${String(p)}`,
						base,
						inserted,
						pristineHead,
						stats
					);
				}
			}
		}
		// The domain was really enumerated: every tamper class flipped at
		// least once and the no-op direction is pinned too.
		expect(stats.flipped).toBeGreaterThan(200);
		expect(stats.noOp).toBeGreaterThan(20);
		// The measured census, printed like the runtime harness prints
		// its claims - the count is the evidence the domain was walked.
		console.log(
			`tamper theorem census: ${String(stats.identity)} identity proofs (x2 modes), ` +
				`${String(stats.flipped)} flips, ${String(stats.noOp)} no-ops`
		);
	});

	it('the equal-timestamp swap stays visible through the stable sort', async () => {
		const base = [RECORD_X, RECORD_Y];
		const pristineHead = (await refChain(base, 'plain')).head;
		await proveCase('equal-ts identity', base, [...base], pristineHead, stats);
		await proveCase('equal-ts swap', base, [RECORD_Y, RECORD_X], pristineHead, stats);
	});

	it('the stride-boundary window: tampering at every checkpoint boundary', async () => {
		// A 130-record ledger with checkpoints at every multiple of the
		// engine's stride: every tamper position around the first two
		// boundaries exercises the resume-from-checkpoint path -
		// divergence below, at, and above each boundary.
		const stride = _checkpointStrideForTesting();
		const count = 2 * stride + 2; // 130 at the current stride of 64
		const strideBase: BmiRecord[] = Array.from({ length: count }, (_, i) => ({
			timestamp: 1_000 + i * 3_600_000,
			bmi: 15 + i * 0.5,
			height: 150 + i,
			weight: Math.round((40 + i * 0.3) * 100) / 100,
			age: i % 2 === 0 ? 20 + (i % 50) : undefined
		}));
		const pristineHead = (await refChain(strideBase, 'plain')).head;
		const positions = [
			0,
			1,
			stride - 3,
			stride - 2,
			stride - 1,
			stride,
			stride + 1,
			stride + 2,
			2 * stride - 3,
			2 * stride - 2,
			2 * stride - 1,
			2 * stride
		];
		for (const i of positions) {
			await proveCase(
				`stride-edit@${String(i)}`,
				strideBase,
				editField(strideBase, i, 'bmi', 999),
				pristineHead,
				stats
			);
			await proveCase(
				`stride-truncate@${String(i)}`,
				strideBase,
				strideBase.filter((_, idx) => idx !== i),
				pristineHead,
				stats
			);
			await proveCase(
				`stride-insert@${String(i)}`,
				strideBase,
				[...strideBase.slice(0, i), FOREIGN[2], ...strideBase.slice(i)],
				pristineHead,
				stats
			);
		}
		// A same-value rewrite at the boundary is a logical no-op (the
		// no-op direction at stride positions too).
		await proveCase(
			`stride-noop@${String(stride)}`,
			strideBase,
			editField(strideBase, stride, 'bmi', strideBase[stride].bmi),
			pristineHead,
			stats
		);
	});
});
