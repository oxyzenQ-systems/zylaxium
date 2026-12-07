// SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
// SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

/**
 * check-branding.ts — branding audit: the old-name bans plus the
 * funding-lane law (night-cyber-blade-2).
 *
 * Fail if any of these banned patterns appear in tracked source or asset files:
 *   - bmi-logo-rounded
 *   - new_bmi_logo
 *   - screenshot-wide.webp
 *   - screenshot-narrow.webp
 *
 * Funding lane law: Open Collective (opencollective.com/oxyzenQ-systems) is
 * the one public financial-support channel. The retired Ko-fi lane must
 * never grow back onto a living surface, and every funding surface (the
 * README, FUNDING.yml, package.json) must name the collective.
 */

import { readdirSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const BANNED = [
	'bmi-logo-rounded',
	'new_bmi_logo',
	'screenshot-wide.webp',
	'screenshot-narrow.webp'
] as const;

// Actionable Ko-fi shapes only - URLs, badge images, config keys - so a
// frozen history sentence that merely mentions the retired lane never
// trips the law.
const BANNED_FUNDING = ['ko-fi.com', 'badge/Ko--fi', 'logo=kofi', 'ko_fi:'] as const;

const SCAN_PATHS = [
	'src',
	'static',
	'README.md',
	'BRANDING.md',
	'docs',
	'package.json',
	'.github'
] as const;

const REQUIRED_FUNDING_URL = 'opencollective.com/oxyzenQ-systems';
// Per-surface spellings: the README and the npm manifest name the full
// URL, the GitHub funding config carries the platform key plus the slug.
const REQUIRED_FUNDING: readonly (readonly [file: string, needle: string])[] = [
	['README.md', REQUIRED_FUNDING_URL],
	['.github/FUNDING.yml', 'open_collective: oxyzenQ-systems'],
	['package.json', REQUIRED_FUNDING_URL]
];

let failed = false;

for (const pattern of [...BANNED, ...BANNED_FUNDING]) {
	const result = await new Deno.Command('grep', {
		args: ['-RInE', '--exclude-dir=archive', pattern, ...SCAN_PATHS],
		cwd: Deno.cwd(),
		stdout: 'piped',
		stderr: 'null'
	}).output();
	if (result.code > 1) {
		console.error(
			`Branding audit could not scan files for "${pattern}" (grep exit ${result.code}).`
		);
		failed = true;
		continue;
	}
	const trimmed = new TextDecoder().decode(result.stdout).trim();
	if (trimmed.length > 0) {
		console.error(`Branding audit FAILED — found banned pattern "${pattern}":`);
		console.error(trimmed);
		failed = true;
	}
}

// The positive seat: every funding surface must still name the collective
// in its own spelling.
for (const [file, needle] of REQUIRED_FUNDING) {
	const text = await readFile(file, 'utf8').catch(() => '');
	if (!text.includes(needle)) {
		console.error(`Funding law FAILED — ${file} must name ${needle}.`);
		failed = true;
	}
}

// Also check that no old asset files exist on disk
const assetsDir = join(process.cwd(), 'static', 'assets');
let entries: string[];
try {
	entries = readdirSync(assetsDir);
} catch {
	console.error('Branding audit WARNING: cannot read static/assets/ directory.');
	process.exit(1);
}

for (const pattern of BANNED) {
	const matching = entries.filter((f) => f.includes(pattern));
	if (matching.length > 0) {
		console.error(`Branding audit FAILED — old asset files still present matching "${pattern}":`);
		for (const f of matching) {
			console.error(`  - static/assets/${f}`);
		}
		failed = true;
	}
}

if (failed) {
	console.error('Branding audit failed.');
	process.exit(1);
}

console.log('Branding audit passed.');
