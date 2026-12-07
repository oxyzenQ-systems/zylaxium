// SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
// SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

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
	if (!threw) {
		throw new Error('Deno audit parser accepted an unrecognized block');
	}
});

Deno.test('parses ANSI-styled advisory blocks (CI emits styling on piped output)', () => {
	const result = parseDenoAudit(
		'\x1b[2m╭ node-tar: Unsafe archive extraction\x1b[22m\n' +
			'│ \x1b[2mSeverity:\x1b[22m   \x1b[1;31mhigh\x1b[0m\n' +
			'│ \x1b[2mPackage:\x1b[22m    tar\x1b[0m\n' +
			'│ \x1b[2mVulnerable:\x1b[22m <8.0.0\x1b[0m\n' +
			'╰ \x1b[2mInfo:\x1b[22m       https://github.com/advisories/GHSA-aaaa-bbbb-cccc\x1b[0m\n\n' +
			'\x1b[1mFound 1 vulnerability\x1b[0m\nSeverity: 0 low, 0 moderate, 1 high, 0 critical\n'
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
		throw new Error('ANSI-styled advisory blocks were not parsed into the policy fields');
	}
});

Deno.test('parses advisory blocks interleaved with CI progress redraw bytes', () => {
	// The exact artifact shape observed in a failing CI run: bare escape
	// bytes wrapping labels and even the summary count, emitted while the
	// advisory database refreshes. The stripped text must parse to the same
	// policy fields as the clean report.
	const result = parseDenoAudit(
		'╭ \x1b\x1bnode-tar: Unsafe archive extraction\x1b\n' +
			'│ \x1b\x1bSeverity:\x1b   \x1b\x1bhigh\x1b\n' +
			'│ \x1b\x1bPackage:\x1b    tar\n' +
			'│ \x1b\x1bVulnerable:\x1b <8.0.0\n' +
			'╰ \x1b\x1bInfo:\x1b       https://github.com/advisories/GHSA-aaaa-bbbb-cccc\n\n' +
			'Found \x1b\x1b1\x1b vulnerability\n'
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
		throw new Error('CI progress redraw artifacts were not parsed into the policy fields');
	}
});
