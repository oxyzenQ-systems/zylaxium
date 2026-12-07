// SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
// SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

/**
 * check-branding.ts — branding audit: ensure no old logo/screenshot names remain.
 *
 * Fail if any of these banned patterns appear in tracked source or asset files:
 *   - bmi-logo-rounded
 *   - new_bmi_logo
 *   - screenshot-wide.webp
 *   - screenshot-narrow.webp
 */

import { readdirSync } from 'node:fs';
import { join } from 'node:path';

const BANNED = [
	'bmi-logo-rounded',
	'new_bmi_logo',
	'screenshot-wide.webp',
	'screenshot-narrow.webp'
] as const;

let failed = false;

for (const pattern of BANNED) {
	const result = await new Deno.Command('grep', {
		args: ['-RInE', pattern, 'src', 'static', 'README.md', 'BRANDING.md', 'docs', 'package.json'],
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
