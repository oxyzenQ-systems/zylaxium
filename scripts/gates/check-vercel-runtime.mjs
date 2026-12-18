// SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
// SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = '.vercel/output';
if (!existsSync(join(root, 'config.json'))) {
	throw new Error('Missing Vercel build output configuration');
}

let functions = 0;
function inspect(directory) {
	for (const entry of readdirSync(directory, { withFileTypes: true })) {
		if (!entry.isDirectory()) continue;
		const path = join(directory, entry.name);
		if (entry.name.endsWith('.func')) {
			const config = JSON.parse(readFileSync(join(path, '.vc-config.json'), 'utf8'));
			if (config.runtime !== 'nodejs24.x') {
				throw new Error(`${path} uses unexpected runtime ${config.runtime}`);
			}
			functions++;
		} else {
			inspect(path);
		}
	}
}

const directory = join(root, 'functions');
if (existsSync(directory)) inspect(directory);
console.log(`Vercel output checked. Node 24 functions: ${functions}`);
