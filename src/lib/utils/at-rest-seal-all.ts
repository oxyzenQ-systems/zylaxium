// SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
// SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

/**
 * The seal-all pass (night-frontier-Z11).
 *
 * The honest limit it retires, stated from the source: coverage was
 * progressive - "plaintext values seal on their next write during an
 * unlocked session, not retroactively" - so a health key written before
 * its enabling moment (bmi.goal is the long-lived one: a goal can sit
 * untouched for months) stayed plaintext at rest indefinitely while
 * sessions that could seal it came and went.
 *
 * The pass: after a session registers through a proven door, every
 * health key whose PERSISTED value is still plaintext re-writes once
 * through the ordinary storageSet seal path (fresh IV per value, the
 * mirror sequence token, the guarded IndexedDB enqueue - the same
 * machinery every sealed write already rides). Already-sealed values
 * are skipped byte-identical: the pass never rewrites an envelope it
 * did not need to touch. The decision reads the localStorage MIRROR,
 * never the cache - after an unlock refresh the cache holds plaintext
 * for sealed values too, so the cache cannot answer "is this sealed
 * at rest?" (the same raw-read lesson isHistorySealedOpaque records).
 *
 * The whole pass holds the origin-wide ledger lock (the
 * commitImportedRecords law), so it can never interleave with a legit
 * save from another tab. The witness is untouched by construction: the
 * re-write persists the same plaintext through the same seal path, and
 * the chain head binds the logical records, not their envelope.
 *
 * The door contract, stated honestly: the pass runs at every
 * production door that registers a session. The cold-load unlock door
 * (at-rest-unlock.ts) wires it; the dormant enableEncryption surface
 * (no UI caller - the audit's dormant-surfaces ledger) carries the
 * same contract for the future enable UI; rotation needs no pass
 * because its Z9 section already re-seals every captured value.
 *
 * Never throws. A pass with no unlocked session is an honest no-op
 * (every count zero, nothing written), and a storageSet whose async
 * seal later fails keeps the documented physics: fail-open to
 * plaintext persistence with a dev warning, because data preservation
 * beats encryption coverage.
 */

import { browser } from '$app/env';
import { isAtRestUnlocked } from './at-rest';
import { getAtRestHealthKeys, isAtRestTagged } from './at-rest-state';
import { withLedgerLock } from './ledger-lock';
import { storageSet } from './storage';
import { refreshHealthKeysFromMirror } from './storage-coherence';
import { warnDevOnce } from './warn-dev';

/** The honest per-key census of one seal-all pass. */
export interface AtRestSealAllResult {
	/** True when a session was unlocked and the pass ran. */
	unlocked: boolean;
	/** Plaintext-persisted health keys rewritten into sealed envelopes. */
	sealed: number;
	/** Values already sealed - skipped byte-identical, never rewritten. */
	alreadySealed: number;
	/** Keys with no persisted value at all. */
	absent: number;
	/** Keys whose persisted state could not be read (storage failure). */
	unreadable: number;
}

const EMPTY_PASS: AtRestSealAllResult = {
	unlocked: false,
	sealed: 0,
	alreadySealed: 0,
	absent: 0,
	unreadable: 0
};

/**
 * Read the persisted state of one health key from the localStorage
 * mirror. Returns null when the key holds no value, and undefined when
 * the mirror cannot be read at all (the count stays honest either way).
 */
function readMirrorState(
	key: string
): { kind: 'plain'; value: string } | { kind: 'sealed' } | null | undefined {
	try {
		const mirror = localStorage.getItem(key);
		if (mirror === null) return null;
		return isAtRestTagged(mirror) ? { kind: 'sealed' } : { kind: 'plain', value: mirror };
	} catch {
		return undefined;
	}
}

/**
 * Seal every plaintext-persisted health value at rest, inside one
 * ledger-lock section. An unlocked session is the precondition (the
 * callers are the proven registration doors); a locked call is an
 * honest no-op that never throws and never writes.
 */
export async function sealAllAtRestValues(): Promise<AtRestSealAllResult> {
	if (!browser || !isAtRestUnlocked()) return { ...EMPTY_PASS };
	return withLedgerLock(async () => {
		// Freshness first (the commitImportedRecords law): the persisted
		// state the pass decides over must be the freshest cross-tab state.
		await refreshHealthKeysFromMirror();
		const result: AtRestSealAllResult = {
			unlocked: true,
			sealed: 0,
			alreadySealed: 0,
			absent: 0,
			unreadable: 0
		};
		for (const key of getAtRestHealthKeys()) {
			const state = readMirrorState(key);
			if (state === undefined) {
				result.unreadable++;
				continue;
			}
			if (state === null) {
				result.absent++;
				continue;
			}
			if (state.kind === 'sealed') {
				// Already sealed at rest: the envelope stays byte-identical.
				result.alreadySealed++;
				continue;
			}
			// The ordinary sealed write: plaintext into the cache, a fresh
			// sealed envelope into both persistence layers (skipBackup: the
			// bytes change, the records do not - the rotation re-seal law).
			storageSet(key, state.value, { skipBackup: true });
			result.sealed++;
		}
		if (result.unreadable > 0) {
			warnDevOnce(
				'at-rest-seal-all',
				'sealAllAtRestValues',
				`The mirror could not be read for ${String(result.unreadable)} health key(s) — those values keep their persisted state`
			);
		}
		return result;
	});
}
