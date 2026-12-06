// SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
// SPDX-License-Identifier: AGPL-3.0-only OR Commercial

import { parseDenoAudit } from '../lib/deno-audit.ts';

Deno.test('parses Deno advisory blocks into policy fields', () => {
	const result = parseDenoAudit(
		'╭ node-tar: Unsafe archive extraction\n' +
			'│ Severity:   high\n' +
			'│ Package:    tar\n' +
			'│ Vulnerable: <8.0.0\n' +
			'╰ Info:       https://github.com/advisories/GHSA-aaaa-bbbb-cccc\n\n' +
			'Found 1 vulnerability\nSeverity: 0 low, 0 moderate, 1 high, 0 critical\n'
	);
	const expected = [
		{
			name: 'tar',
			severity: 'high',
			ghsa: 'GHSA-aaaa-bbbb-cccc',
			title: 'Unsafe archive extraction',
			url: 'https://github.com/advisories/GHSA-aaaa-bbbb-cccc',
			vulnerableVersions: '<8.0.0'
		}
	];
	if (JSON.stringify(result) !== JSON.stringify(expected)) {
		throw new Error('Deno audit advisory parser returned unexpected fields');
	}
});

Deno.test('fails closed on an unrecognized advisory block', () => {
	let threw = false;
	try {
		parseDenoAudit('╭ unknown output\nFound 1 vulnerability');
	} catch {
		threw = true;
	}
	if (!threw) throw new Error('Deno audit parser accepted an unrecognized block');
});
