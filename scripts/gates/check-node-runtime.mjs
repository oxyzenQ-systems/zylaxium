// SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
// SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(path, 'utf8');
const fail = (message) => {
	console.error(message);
	process.exit(1);
};

const manifest = JSON.parse(read('package.json'));
if (manifest.engines?.node !== '24.x') fail('package.json must select Node 24.x');
if (!/^node 24\.x$/m.test(read('.tool-versions'))) fail('.tool-versions must select Node 24.x');
if (process.versions.node.split('.')[0] !== '24') fail('Run this check with Node 24.x');

for (const workflow of ['ci', 'release', 'maintenance', 'security-audit', 'axp1-znq', 'proofs']) {
	const source = read(`.github/workflows/${workflow}.yml`);
	if (/NODE_VERSION: 26|node-version: 26|nodejs26\.x/.test(source)) {
		fail(`${workflow} still selects Node 26`);
	}
	if (/VERCEL_NODE_RUNTIME:/.test(source) && !/VERCEL_NODE_RUNTIME: nodejs24\.x/.test(source)) {
		fail(`${workflow} has an unexpected Vercel runtime`);
	}
}

if (process.argv.includes('--latest')) {
	const response = await fetch('https://nodejs.org/dist/index.json', {
		signal: AbortSignal.timeout(30000)
	});
	if (!response.ok) fail(`Node release index returned HTTP ${response.status}`);
	const releases = await response.json();
	const latest = releases.find((release) => /^v24\.\d+\.\d+$/.test(release.version));
	if (!latest) fail('No Node 24 release found in the official index');
	if (`v${process.versions.node}` !== latest.version) {
		fail(`CI is running v${process.versions.node}; official latest is ${latest.version}`);
	}
	console.log(`Node ${latest.version} matches the latest official 24.x release`);
} else {
	console.log(`Node ${process.versions.node} matches the runtime policy`);
}
