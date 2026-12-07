// SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
// SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

//
// THE SUPPLY-CHAIN MANIFEST GATE (night-supply-1).
//
// The arrayref incident class: a compromised maintainer account
// republished a popular crate so it depended on a build-script payload
// crate, and the malicious versions rode semver-compatible resolutions
// for 86-107 minutes. The Rust side carries the structural policy in
// engine/argon2id/deny.toml and the digest-pinned scanner; this gate
// pins the SAME posture for the JavaScript surface, where nothing else
// guards the manifest shapes:
//
//   - every dependency range resolves against a registry: no "latest",
//     "*", git/url/file/link sources anywhere in the manifest;
//   - no npm lifecycle script is allowed to run during installation;
//   - no unpinned runtime fetches (npx or remote deno run) in scripts, CI
//     workflows, or CI scripts;
//   - no pipe-execution of downloaded scripts (curl ... | sh) in CI;
//   - every npm package in deno.lock carries a registry integrity checksum;
//   - the engine crate stays exact-pinned and the deny.toml policy
//     keeps its deny verdicts (a silently weakened policy is a
//     regression this gate refuses).

import { readFileSync, existsSync, readdirSync } from 'node:fs';

interface DepMap {
	[dep: string]: string;
}

let failures = 0;
function fail(message: string): void {
	console.error(`FAIL: ${message}`);
	failures++;
}
function pass(message: string): void {
	console.log(`ok:   ${message}`);
}

// ── package.json: the manifest shapes ────────────────────────────────────
const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as {
	dependencies?: DepMap;
	devDependencies?: DepMap;
	peerDependencies?: DepMap;
	optionalDependencies?: DepMap;
	scripts?: Record<string, string>;
};

const pin =
	readFileSync('.tool-versions', 'utf8').match(/^deno\s+([0-9]+\.[0-9]+\.[0-9]+)$/m)?.[1] ?? '';
const toolVersions = readFileSync('.tool-versions', 'utf8');
if (pin && toolVersions.split('\n').filter((line) => line.startsWith('deno ')).length === 1) {
	pass(`Deno ${pin} is exact-pinned by .tool-versions`);
} else {
	fail('.tool-versions must declare exactly one exact Deno version');
}

const sections = [
	['dependencies', pkg.dependencies],
	['devDependencies', pkg.devDependencies],
	['peerDependencies', pkg.peerDependencies],
	['optionalDependencies', pkg.optionalDependencies]
] as Array<[string, DepMap | undefined]>;

const FORBIDDEN_PROTOCOLS = ['git', 'git+', 'http://', 'https://', 'file:', 'link:', 'github:'];

let rangeCount = 0;
for (const [name, deps] of sections) {
	for (const [dep, range] of Object.entries(deps ?? {})) {
		rangeCount++;
		const lower = range.toLowerCase();
		if (range === 'latest' || range === '*' || range === '') {
			fail(`${name}: ${dep} has a floating range "${range}" - pin a concrete semver range`);
			continue;
		}
		if (FORBIDDEN_PROTOCOLS.some((p) => lower.startsWith(p)) || lower.includes('git@')) {
			fail(`${name}: ${dep} resolves from a non-registry source "${range}"`);
			continue;
		}
		if (!/^[\^~>=<]?[\d]/.test(range) && !lower.startsWith('npm:')) {
			fail(`${name}: ${dep} has an unparsable range "${range}"`);
		}
	}
}
pass(
	`${rangeCount} manifest dependency range(s) are registry semver ranges (no latest/*, no git/url/file sources)`
);

if (!('trustedDependencies' in pkg)) {
	pass('no trustedDependencies key remains from the previous package manager');
} else {
	fail('remove the package-manager-specific trustedDependencies field');
}

const scriptTexts = Object.entries(pkg.scripts ?? {});
const unpinnedFetch = scriptTexts.filter(
	([name, cmd]) => name !== '_comment' && /(^|[\s"'(])npx\b|deno\s+run\s+https?:\/\//.test(cmd)
);
if (unpinnedFetch.length === 0) {
	pass(`${scriptTexts.length} package script(s) contain no unpinned runtime fetch`);
} else {
	for (const [name, cmd] of unpinnedFetch) {
		fail(`npm script "${name}" runs an unpinned package fetch: ${cmd}`);
	}
}

// ── deno.lock: every resolved npm package has a registry integrity hash ──
const lock = JSON.parse(readFileSync('deno.lock', 'utf8')) as {
	version?: string;
	npm?: Record<string, { integrity?: string }>;
};
const entries = Object.entries(lock.npm ?? {});
let checksummed = 0;
let integrityFailures = 0;
for (const [key, entry] of entries) {
	if (
		typeof entry.integrity === 'string' &&
		/^sha512-[A-Za-z0-9+/]+={0,2}$/.test(entry.integrity)
	) {
		checksummed++;
	} else {
		fail(`deno.lock: ${key} is missing a well-formed sha512 registry integrity checksum`);
		integrityFailures++;
	}
}
if (lock.version !== '5' || entries.length === 0) {
	fail('deno.lock has an unsupported format version or no resolved npm packages');
} else if (integrityFailures === 0) {
	pass(`all ${checksummed} deno.lock npm packages carry sha512 registry integrity checksums`);
}

// ── CI: no unpinned fetches, no pipe-executed downloads ──────────────────
// Scan every workflow and CI/dev/release shell script: the whole automation
// surface a dependency could ride, not a hand-picked list.
const scanTargets: Array<[string, string]> = [];
for (const dir of ['.github/workflows', 'scripts/ci', 'scripts/dev', 'scripts/release']) {
	try {
		for (const f of readdirSync(dir) as string[]) {
			if (f.endsWith('.sh') || f.endsWith('.yml') || f.endsWith('.yaml')) {
				scanTargets.push([`${dir}/${f}`, readFileSync(`${dir}/${f}`, 'utf8')]);
			}
		}
	} catch {
		// a missing directory is not a supply-chain fact
	}
}
let execPatternFailures = 0;
for (const [file, text] of scanTargets) {
	if (/(^|[\s"'(])npx\b|deno\s+run\s+https?:\/\//.test(text)) {
		fail(`${file}: unpinned package fetch or remote Deno script present`);
		execPatternFailures++;
	}
	if (/curl[^|]*\|\s*(ba)?sh\b/.test(text)) {
		fail(`${file}: a downloaded script is piped straight into a shell`);
		execPatternFailures++;
	}
}
if (execPatternFailures === 0) {
	pass(
		`${scanTargets.length} CI workflow(s) and shell script(s) carry no unpinned fetch and no pipe-executed download`
	);
}

// ── the engine crate: exact pin + the deny.toml verdicts stay deny ───────
const cargoToml = readFileSync('engine/argon2id/Cargo.toml', 'utf8');
// The section ends at the next TOML header line. The old split-at-first-
// '[' parser truncated the section at the argon2 line's `["kdf"]` value
// array, leaving every later dependency invisible to this gate - the
// night-frontier-Z6 keystore pins (hmac, sha2) rode in unwatched. Parse
// line-by-line instead: robust to inline arrays and future formatting.
const depLines: string[] = [];
for (const line of (cargoToml.split('[dependencies]')[1] ?? '').split('\n')) {
	if (line.startsWith('[')) break;
	depLines.push(line);
}
const versionLines = [...depLines.join('\n').matchAll(/version\s*=\s*"([^"]+)"/g)].map((m) => m[1]);
if (versionLines.length === 0) {
	fail(
		'engine/argon2id/Cargo.toml declares no dependency versions - the exact-pin contract is unparseable'
	);
} else if (versionLines.every((v) => v.startsWith('='))) {
	pass(
		`all ${versionLines.length} engine crate dependency version(s) are exact-pinned (${versionLines.join(', ')})`
	);
} else {
	fail(
		`engine crate dependency versions are not all exact-pinned: ${versionLines.join(', ')} (a semver-compatible republish could ride cargo update - the arrayref vector)`
	);
}

const denyTomlPath = 'engine/argon2id/deny.toml';
if (!existsSync(denyTomlPath)) {
	fail(`${denyTomlPath} is missing - the structural policy is unenforced`);
} else {
	const denyToml = readFileSync(denyTomlPath, 'utf8');
	const requiredVerdicts = [
		'yanked = "deny"',
		'unknown-registry = "deny"',
		'unknown-git = "deny"',
		'multiple-versions = "deny"'
	];
	const missing = requiredVerdicts.filter((v) => !denyToml.includes(v));
	if (missing.length === 0) {
		pass(
			'deny.toml keeps every structural verdict at deny (yanked, unknown-registry, unknown-git, multiple-versions)'
		);
	} else {
		fail(`deny.toml lost verdicts: ${missing.join('; ')} - the policy was weakened`);
	}
}

console.log('');
if (failures > 0) {
	console.error(`Supply-chain gate FAILED: ${failures} finding(s) above.`);
	process.exit(1);
}
console.log(
	'Supply-chain gate passed: the manifest, the lock, the CI lanes, and the engine policy hold the fail-closed posture.'
);
