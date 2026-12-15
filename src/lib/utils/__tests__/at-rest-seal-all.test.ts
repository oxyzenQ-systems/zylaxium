// SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
// SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

// @vitest-environment node
//
// night-frontier-Z11 - the seal-all battery.
//
// The gap this pins shut: at-rest coverage was progressive ("plaintext
// values seal on their next write during an unlocked session, not
// retroactively"), so bmi.goal - a value that can sit untouched for
// months - stayed plaintext at rest indefinitely. Pinned here:
//   1. A locked session is an honest no-op: nothing written, every
//      count zero, never a throw.
//   2. An unlocked pass seals every plaintext-persisted health key:
//      fresh envelopes in both persistence layers, the same plaintext
//      recoverable through the open path.
//   3. Already-sealed values are skipped byte-identical: the mixed
//      state re-seals ONLY the plaintext keys.
//   4. The witness is untouched: the chain head binds the logical
//      records, and the pass persists the same plaintext through the
//      same seal path.
//   5. The cold-load unlock door wires the pass end to end: a proven
//      unlock leaves no plaintext health key behind.
//   6. An unreadable mirror degrades honestly: the key is counted,
//      never guessed, never written blind.

import { describe, it, expect, vi, beforeEach } from 'vitest';

// Polyfill localStorage for @vitest-environment node (no DOM)
const lsStore = new Map<string, string>();
vi.stubGlobal('localStorage', {
	getItem: (k: string) => lsStore.get(k) ?? null,
	setItem: (k: string, v: string) => lsStore.set(k, String(v)),
	removeItem: (k: string) => lsStore.delete(k),
	clear: () => lsStore.clear()
});

// In-memory IndexedDB stand-in: the meta store (salt, verifier, witness)
// and the key-value store, so the full persistence stack runs.
const dbState = vi.hoisted(() => ({
	meta: new Map<string, string>(),
	kv: new Map<string, string>()
}));

vi.mock('../db', () => ({
	isIndexedDbAvailable: () => true,
	dbMetaGet: vi.fn(async (key: string) => dbState.meta.get(key) ?? null),
	dbMetaSet: vi.fn(async (key: string, value: string) => {
		dbState.meta.set(key, value);
	}),
	dbSet: vi.fn(async (key: string, value: string) => {
		dbState.kv.set(key, value);
	}),
	dbRemove: vi.fn(async (key: string) => {
		dbState.kv.delete(key);
	}),
	dbGetAll: vi.fn(async () => Array.from(dbState.kv, ([key, value]) => ({ key, value }))),
	dbClose: vi.fn(),
	dbBackupSave: vi.fn(async () => 1),
	dbBackupGetAll: vi.fn(async () => []),
	dbBackupLatest: vi.fn(async () => null),
	dbBackupDelete: vi.fn(async () => {})
}));

vi.mock('../app-version', () => ({
	getAppVersionRaw: () => '80.8.5'
}));

import { _resetAtRestStateForTesting, getAtRestSessionKey, isAtRestTagged } from '../at-rest-state';
import { _resetSealKeyForTesting } from '../seal-key';
import { _resetWitnessKeyForTesting } from '../witness-key';
import { isAtRestUnlocked, openAtRestValue } from '../at-rest';
import { enableEncryption } from '../crypto';
import {
	STORAGE_KEYS,
	_resetIdbWriteSeqForTesting,
	_getIdbWriteQueue,
	storageGet,
	storageInvalidateAll,
	setRestoreMode,
	initStorage
} from '../storage';
import { commitImportedRecords, auditLedgerContinuity } from '../bmi-history';
import { toRecord } from '../history-io';
import { META_LEDGER_CHAIN } from '../ledger-continuity';
import { _drainLedgerContinuityForTesting } from '../ledger-continuity';
import { attemptLedgerUnlock } from '../at-rest-unlock';
import { sealAllAtRestValues } from '../at-rest-seal-all';

const PW = 'seal-all battery passphrase';

const HISTORY = STORAGE_KEYS.HISTORY;
const GOAL = STORAGE_KEYS.BMI_GOAL;
const GOAL_START = STORAGE_KEYS.BMI_GOAL_START;

const HISTORY_RECORDS = [
	{ timestamp: 1_700_000_000_000, bmi: 22.5, height: 175, weight: 70, age: 30 },
	{ timestamp: 1_700_086_400_000, bmi: 23.1, height: 176, weight: 71 }
];
const HISTORY_JSON = JSON.stringify(HISTORY_RECORDS);
const GOAL_JSON = JSON.stringify({ targetBmi: 22.4 });
const GOAL_START_JSON = JSON.stringify({ startBmi: 24.1 });

/** Simulate the cold locked load: the volatile session and cache are gone. */
function coldLockedLoad(): void {
	_resetSealKeyForTesting(getAtRestSessionKey());
	_resetAtRestStateForTesting();
	_resetWitnessKeyForTesting();
	storageInvalidateAll();
}

/** Wait until the mirror carries the sealed envelope, then drain the
 * queues (the seal promise may still be in flight after the commit
 * returns - the same determinism law the rotation battery follows). */
async function awaitSealedEnvelope(key: string): Promise<string> {
	await vi.waitFor(() => expect(isAtRestTagged(lsStore.get(key) ?? null)).toBe(true), {
		timeout: 8000,
		interval: 50
	});
	await _getIdbWriteQueue(key);
	await _drainLedgerContinuityForTesting();
	return lsStore.get(key)!;
}

/** Persist a value the way a locked/plaintext era would have: both
 * layers hold plaintext, written directly (a storageSet while
 * unlocked would seal it - the exact behavior under test). */
function seedPlaintext(key: string, value: string): void {
	lsStore.set(key, value);
	dbState.kv.set(key, value);
}

beforeEach(() => {
	coldLockedLoad();
	_resetIdbWriteSeqForTesting();
	setRestoreMode(false);
	dbState.meta.clear();
	dbState.kv.clear();
	lsStore.clear();
	initStorage();
});

describe('seal-all is an honest no-op while locked (night-frontier-Z11)', () => {
	it('writes nothing and counts everything zero', async () => {
		seedPlaintext(HISTORY, HISTORY_JSON);
		seedPlaintext(GOAL, GOAL_JSON);
		const beforeHistory = lsStore.get(HISTORY);
		const beforeGoal = lsStore.get(GOAL);

		const result = await sealAllAtRestValues();

		expect(result).toEqual({
			unlocked: false,
			sealed: 0,
			alreadySealed: 0,
			absent: 0,
			unreadable: 0
		});
		expect(lsStore.get(HISTORY)).toBe(beforeHistory);
		expect(lsStore.get(GOAL)).toBe(beforeGoal);
	});
});

describe('seal-all seals every plaintext health key once unlocked', () => {
	it('rewrites plaintext values into fresh envelopes in both layers', async () => {
		await enableEncryption(PW);
		expect(isAtRestUnlocked()).toBe(true);
		// The pre-Z11 state: plaintext persisted from an era without a
		// session (or a device that never rewrote the key since).
		seedPlaintext(HISTORY, HISTORY_JSON);
		seedPlaintext(GOAL, GOAL_JSON);

		const result = await sealAllAtRestValues();

		expect(result.unlocked).toBe(true);
		expect(result.sealed).toBe(2);
		expect(result.alreadySealed).toBe(0);
		expect(result.absent).toBe(1); // goal.start holds no value

		const sealedHistory = await awaitSealedEnvelope(HISTORY);
		const sealedGoal = await awaitSealedEnvelope(GOAL);
		expect(isAtRestTagged(sealedHistory)).toBe(true);
		expect(isAtRestTagged(sealedGoal)).toBe(true);
		// The sealed truth lands in BOTH persistence layers.
		expect(dbState.kv.get(HISTORY)).toBe(sealedHistory);
		expect(dbState.kv.get(GOAL)).toBe(sealedGoal);
		// The same plaintext comes back through the open path.
		expect(await openAtRestValue(sealedHistory)).toBe(HISTORY_JSON);
		expect(await openAtRestValue(sealedGoal)).toBe(GOAL_JSON);
		// The unlocked realm still serves plaintext reads.
		expect(storageGet(HISTORY)).toBe(HISTORY_JSON);
	});

	it('skips already-sealed values byte-identical (the mixed state)', async () => {
		await enableEncryption(PW);
		// History sealed by its own write (the ordinary path); the goal
		// still plaintext - exactly the long-lived gap the pass exists for.
		await commitImportedRecords(HISTORY_RECORDS.map((r) => toRecord(r)));
		const sealedHistory = await awaitSealedEnvelope(HISTORY);
		seedPlaintext(GOAL, GOAL_JSON);

		const result = await sealAllAtRestValues();

		expect(result.sealed).toBe(1);
		expect(result.alreadySealed).toBe(1);
		// The untouched envelope stays byte-identical.
		expect(lsStore.get(HISTORY)).toBe(sealedHistory);
		// Only the goal gained a fresh envelope.
		const sealedGoal = await awaitSealedEnvelope(GOAL);
		expect(await openAtRestValue(sealedGoal)).toBe(GOAL_JSON);
		expect(await openAtRestValue(lsStore.get(HISTORY)!)).toBe(HISTORY_JSON);
	});

	it('leaves the continuity witness untouched (the head binds records, not envelopes)', async () => {
		await enableEncryption(PW);
		await commitImportedRecords(HISTORY_RECORDS.map((r) => toRecord(r)));
		await awaitSealedEnvelope(HISTORY);
		seedPlaintext(GOAL, GOAL_JSON);
		const witnessBefore = dbState.meta.get(META_LEDGER_CHAIN);

		await sealAllAtRestValues();
		await awaitSealedEnvelope(GOAL);

		expect(dbState.meta.get(META_LEDGER_CHAIN)).toBe(witnessBefore);
		const audit = await auditLedgerContinuity();
		expect(audit.state).toBe('ok');
		expect(audit.computed!.length).toBe(2);
	});

	it('counts an unreadable mirror honestly instead of writing blind', async () => {
		await enableEncryption(PW);
		seedPlaintext(HISTORY, HISTORY_JSON);
		// One unreadable key: the mirror read throws for the history key.
		const originalGetItem = localStorage.getItem.bind(localStorage);
		const getItemSpy = vi.spyOn(localStorage, 'getItem').mockImplementation((k: string) => {
			if (k === HISTORY) throw new Error('storage unavailable');
			return originalGetItem(k);
		});

		try {
			const result = await sealAllAtRestValues();
			expect(result.unlocked).toBe(true);
			expect(result.sealed).toBe(0);
			expect(result.unreadable).toBe(1);
			expect(result.absent).toBe(2);
			// Nothing was written for the unreadable key.
			expect(lsStore.get(HISTORY)).toBe(HISTORY_JSON);
		} finally {
			getItemSpy.mockRestore();
		}
	});
});

describe('the cold-load unlock door runs the pass end to end (night-frontier-Z11)', () => {
	it('a proven unlock leaves no plaintext health key behind', async () => {
		// The device state the door exists for: history sealed by an
		// earlier session, the goal still plaintext, then a cold load.
		await enableEncryption(PW);
		await commitImportedRecords(HISTORY_RECORDS.map((r) => toRecord(r)));
		const sealedHistoryBefore = await awaitSealedEnvelope(HISTORY);
		seedPlaintext(GOAL, GOAL_JSON);
		coldLockedLoad();
		expect(isAtRestUnlocked()).toBe(false);
		// The locked audit cannot measure through the sealed history.
		expect((await auditLedgerContinuity()).state).toBe('sealed-opaque');

		const unlocked = await attemptLedgerUnlock(PW);

		expect(unlocked).toBe(true);
		expect(isAtRestUnlocked()).toBe(true);
		// The door sealed the goal: the pass ran through the real unlock
		// path, the same UI flow UnlockLedgerFloat drives.
		const sealedGoal = await awaitSealedEnvelope(GOAL);
		expect(await openAtRestValue(sealedGoal)).toBe(GOAL_JSON);
		// The history envelope was skipped, not rewritten: its bytes
		// survive the door byte-identical (skipped = never re-encrypted).
		expect(lsStore.get(HISTORY)).toBe(sealedHistoryBefore);
		const audit = await auditLedgerContinuity();
		expect(audit.state).toBe('ok');
	});

	it('a refused passphrase runs no pass (the ledger stays exactly as locked)', async () => {
		await enableEncryption(PW);
		await commitImportedRecords(HISTORY_RECORDS.map((r) => toRecord(r)));
		await awaitSealedEnvelope(HISTORY);
		seedPlaintext(GOAL, GOAL_JSON);
		coldLockedLoad();

		const unlocked = await attemptLedgerUnlock('wrong passphrase');

		expect(unlocked).toBe(false);
		expect(isAtRestUnlocked()).toBe(false);
		// The plaintext goal is untouched: no session, no seal.
		expect(lsStore.get(GOAL)).toBe(GOAL_JSON);
	});
});
