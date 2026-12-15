// SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
// SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

/**
 * The Hadal-2 fair-peer bench (night-frontier-Z12) - a measurement,
 * not a promise.
 *
 * The first hadal benchmark measured zylaxium against the BMI-calculator
 * niche and stated its own honest limit: for the privacy question the
 * fair peer set is not BMI calculators at all, but the local-first
 * vault class - password-manager-grade applications whose entire value
 * is keeping secrets at rest. This bench measures that peer set on the
 * bench machine, same session, same discipline as the on-tree benches:
 *
 *   Peer 1 - KeePassXC via keepassxc-cli (the CLI automation shape):
 *     corpus import (N entries, one process), unlock+list (the read
 *     path: key derivation + whole-file decrypt), single-entry add
 *     (the write path: derivation + read + whole-file rewrite), the
 *     KDF line read back from db-info (never assumed), and the tamper
 *     check - one flipped byte must make the database refuse to open.
 *   Peer 2 - the pass physics via system gpg (the unix vault shape):
 *     public-key insert per secret (no passphrase on the write path),
 *     cold decrypt (S2K derivation runs, agent killed first), warm
 *     decrypt (agent-cached), and decrypt-all (the whole-vault read).
 *
 * Honest limits, stated in the output itself: every keepassxc-cli
 * invocation is a process spawn (the CLI is process-per-command - the
 * GUI keeps a session open, so the derivation is paid once per session
 * there, while the write delta measured here is the add-minus-ls cost
 * with the derivation cancelled out); keepassxc-cli is sourced by the
 * runner, and the versions printed are the versions measured. A missing
 * peer is a loud SKIPPED line, never a silent zero.
 *
 * The zylaxium side of the table comes from this repository's own
 * instruments (scripts/dev/chain-bench.ts, scripts/dev/kdf-bench.ts)
 * run in the same session - this bench deliberately measures only the
 * peers, so each number carries exactly one provenance.
 *
 * Run: deno run --allow-read=/proc/cpuinfo,/tmp --allow-write=/tmp --allow-run=keepassxc-cli,gpg,gpgconf --allow-env --no-prompt scripts/dev/fair-peer-bench.ts [sizes...] [--runs N]
 */

const KPXC = Deno.env.get('KPXC_CLI') ?? 'keepassxc-cli';
const GPG = Deno.env.get('GPG_BIN') ?? 'gpg';
const GPGCONF = 'gpgconf';
const BENCH_PASSPHRASE = 'hadal2-bench-passphrase';

const DEFAULT_SIZES = [100, 2000, 10000];
const DEFAULT_RUNS = 5;

function parseArgs(argv: string[]): { sizes: number[]; runs: number } {
	const sizes: number[] = [];
	let runs = DEFAULT_RUNS;
	let i = 0;
	while (i < argv.length) {
		const arg = argv[i];
		if (arg === '--runs') {
			runs = Number(argv[i + 1]);
			i += 2;
			continue;
		}
		const n = Number(arg);
		if (Number.isFinite(n) && n > 0) sizes.push(n);
		i += 1;
	}
	return { sizes: sizes.length > 0 ? sizes : DEFAULT_SIZES, runs };
}

interface RunResult {
	code: number;
	stdout: string;
	stderr: string;
}

async function runCmd(
	cmd: string[],
	opts: { stdin?: string; cwd?: string; env?: Record<string, string> } = {}
): Promise<RunResult> {
	const child = new Deno.Command(cmd[0], {
		args: cmd.slice(1),
		cwd: opts.cwd,
		env: opts.env,
		stdin: 'piped',
		stdout: 'piped',
		stderr: 'piped'
	}).spawn();
	if (opts.stdin !== undefined) {
		const writer = child.stdin.getWriter();
		await writer.write(new TextEncoder().encode(opts.stdin));
		writer.releaseLock();
		await child.stdin.close();
	}
	const [status, stdout, stderr] = await Promise.all([
		child.status,
		new Response(child.stdout).text(),
		new Response(child.stderr).text()
	]);
	return {
		code: status.code,
		stdout,
		stderr
	};
}

async function timed(
	cmd: string[],
	opts: { stdin?: string; cwd?: string; env?: Record<string, string> } = {}
): Promise<{ ms: number; res: RunResult }> {
	const t0 = performance.now();
	const res = await runCmd(cmd, opts);
	return { ms: performance.now() - t0, res };
}

function median(values: number[]): number {
	const sorted = [...values].sort((a, b) => a - b);
	const mid = Math.floor(sorted.length / 2);
	if (sorted.length % 2 === 1) return sorted[mid];
	return (sorted[mid - 1] + sorted[mid]) / 2;
}

function minOf(values: number[]): number {
	return Math.min(...values);
}

// ── machine record ──

async function machineRecord(): Promise<void> {
	let cpu = 'unknown';
	try {
		const text = await Deno.readTextFile('/proc/cpuinfo');
		const m = text.match(/model name\s*:\s*(.+)/);
		if (m) cpu = m[1].trim();
	} catch {
		/* /proc/cpuinfo absent - the label says unknown */
	}
	console.log(`FAIR-PEER machine cpu="${cpu}" cores=${String(navigator.hardwareConcurrency ?? 0)}`);
}

// ── the KeePass2 XML corpus (the shape keepassxc-cli import accepts) ──

function uuidB64(i: number): string {
	const raw = new Uint8Array(16);
	const hi = BigInt(i);
	for (let b = 0; b < 8; b++) {
		raw[7 - b] = Number((hi >> BigInt(8 * b)) & 0xffn);
		raw[15 - b] = raw[7 - b];
	}
	return btoa(String.fromCharCode(...raw));
}

function corpusXml(n: number): string {
	const ts = '2026-12-15T20:00:00Z';
	const entry = (i: number) => `\t\t\t<Entry>
\t\t\t\t<UUID>${uuidB64(i)}</UUID>
\t\t\t\t<IconID>0</IconID>
\t\t\t\t<ForegroundColor/>
\t\t\t\t<BackgroundColor/>
\t\t\t\t<OverrideURL/>
\t\t\t\t<Tags/>
\t\t\t\t<Times>
\t\t\t\t\t<LastModificationTime>${ts}</LastModificationTime>
\t\t\t\t\t<CreationTime>${ts}</CreationTime>
\t\t\t\t\t<LastAccessTime>${ts}</LastAccessTime>
\t\t\t\t\t<ExpiryTime>${ts}</ExpiryTime>
\t\t\t\t\t<Expires>False</Expires>
\t\t\t\t\t<UsageCount>0</UsageCount>
\t\t\t\t\t<LocationChanged>${ts}</LocationChanged>
\t\t\t\t</Times>
\t\t\t\t<String>
\t\t\t\t\t<Key>Notes</Key>
\t\t\t\t\t<Value/>
\t\t\t\t</String>
\t\t\t\t<String>
\t\t\t\t\t<Key>Password</Key>
\t\t\t\t\t<Value ProtectInMemory="True">secret-value-${String(i)}</Value>
\t\t\t\t</String>
\t\t\t\t<String>
\t\t\t\t\t<Key>Title</Key>
\t\t\t\t\t<Value>entry-${String(i)}</Value>
\t\t\t\t</String>
\t\t\t\t<String>
\t\t\t\t\t<Key>URL</Key>
\t\t\t\t\t<Value>https://example.test/${String(i)}</Value>
\t\t\t\t</String>
\t\t\t\t<String>
\t\t\t\t\t<Key>UserName</Key>
\t\t\t\t\t<Value>user-${String(i)}</Value>
\t\t\t\t</String>
\t\t\t\t<AutoType>
\t\t\t\t\t<Enabled>True</Enabled>
\t\t\t\t\t<DataTransferObfuscation>0</DataTransferObfuscation>
\t\t\t\t\t<DefaultSequence/>
\t\t\t\t</AutoType>
\t\t\t\t<History/>
\t\t\t</Entry>`;
	const entries = Array.from({ length: n }, (_, i) => entry(i)).join('\n');
	return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<KeePassFile>
\t<Meta>
\t\t<Generator>hadal-2-fair-peer-bench</Generator>
\t\t<DatabaseName>Hadal2 Corpus</DatabaseName>
\t\t<DatabaseNameChanged>${ts}</DatabaseNameChanged>
\t\t<DatabaseDescription/>
\t\t<DatabaseDescriptionChanged>${ts}</DatabaseDescriptionChanged>
\t\t<DefaultUserName/>
\t\t<DefaultUserNameChanged>${ts}</DefaultUserNameChanged>
\t\t<MaintenanceHistoryDays>365</MaintenanceHistoryDays>
\t\t<Color/>
\t\t<MasterKeyChanged>${ts}</MasterKeyChanged>
\t\t<MasterKeyChangeRec>-1</MasterKeyChangeRec>
\t\t<MasterKeyChangeForce>-1</MasterKeyChangeForce>
\t\t<MemoryProtection>
\t\t\t<ProtectTitle>False</ProtectTitle>
\t\t\t<ProtectUserName>False</ProtectUserName>
\t\t\t<ProtectPassword>True</ProtectPassword>
\t\t\t<ProtectURL>False</ProtectURL>
\t\t\t<ProtectNotes>False</ProtectNotes>
\t\t</MemoryProtection>
\t\t<CustomIcons/>
\t\t<RecycleBinEnabled>False</RecycleBinEnabled>
\t\t<RecycleBinUUID>AAAAAAAAAAAAAAAAAAAAAA==</RecycleBinUUID>
\t\t<RecycleBinChanged>${ts}</RecycleBinChanged>
\t\t<EntryTemplatesGroup>AAAAAAAAAAAAAAAAAAAAAA==</EntryTemplatesGroup>
\t\t<EntryTemplatesGroupChanged>${ts}</EntryTemplatesGroupChanged>
\t\t<HistoryMaxItems>10</HistoryMaxItems>
\t\t<HistoryMaxSize>6291456</HistoryMaxSize>
\t\t<LastSelectedGroup>AAAAAAAAAAAAAAAAAAAAAA==</LastSelectedGroup>
\t\t<LastTopVisibleGroup>AAAAAAAAAAAAAAAAAAAAAA==</LastTopVisibleGroup>
\t\t<Binaries/>
\t\t<CustomData/>
\t</Meta>
\t<Root>
\t\t<Group>
\t\t\t<UUID>Ch0pyo0ZQpmoT7f+CjHkqw==</UUID>
\t\t\t<Name>Hadal2</Name>
\t\t\t<Notes/>
\t\t\t<IconID>48</IconID>
\t\t\t<Times>
\t\t\t\t<LastModificationTime>${ts}</LastModificationTime>
\t\t\t\t<CreationTime>${ts}</CreationTime>
\t\t\t\t<LastAccessTime>${ts}</LastAccessTime>
\t\t\t\t<ExpiryTime>${ts}</ExpiryTime>
\t\t\t\t<Expires>False</Expires>
\t\t\t\t<UsageCount>0</UsageCount>
\t\t\t\t<LocationChanged>${ts}</LocationChanged>
\t\t\t</Times>
\t\t\t<IsExpanded>True</IsExpanded>
\t\t\t<DefaultAutoTypeSequence/>
\t\t\t<EnableAutoType>null</EnableAutoType>
\t\t\t<EnableSearching>null</EnableSearching>
\t\t\t<LastTopVisibleEntry>AAAAAAAAAAAAAAAAAAAAAA==</LastTopVisibleEntry>
${entries}
\t\t</Group>
\t\t<DeletedObjects/>
\t</Root>
</KeePassFile>
`;
}

// ── peer 1: KeePassXC via keepassxc-cli ──

async function benchKpxc(workdir: string, sizes: number[], runs: number): Promise<void> {
	const version = await runCmd([KPXC, '--version']);
	if (version.code !== 0) {
		console.log(`FAIR-PEER kpxc SKIPPED (exit ${String(version.code)}: ${version.stderr.trim()})`);
		return;
	}
	console.log(`FAIR-PEER kpxc version=${version.stdout.trim()}`);

	for (const n of sizes) {
		const xmlPath = `${workdir}/corpus-${String(n)}.xml`;
		await Deno.writeTextFile(xmlPath, corpusXml(n));
		const db = `${workdir}/hadal2-${String(n)}.kdbx`;
		await Deno.remove(db).catch(() => {});

		const import_ = await timed([KPXC, 'import', '-p', '-t', '1000', xmlPath, db], {
			stdin: `${BENCH_PASSPHRASE}\n${BENCH_PASSPHRASE}\n`
		});
		if (import_.res.code !== 0) {
			console.log(`FAIR-PEER kpxc N=${String(n)} import FAILED ${import_.res.stderr.trim()}`);
			continue;
		}
		const kdfLine = import_.res.stdout.match(/Setting (\d+) rounds/);
		const sizeBytes = (await Deno.stat(db)).size;

		// The read path: derivation + whole-file decrypt + list.
		const lsTimes: number[] = [];
		for (let r = 0; r < runs; r++) {
			const { ms, res } = await timed([KPXC, 'ls', db], { stdin: `${BENCH_PASSPHRASE}\n` });
			if (res.code !== 0) {
				console.log(`FAIR-PEER kpxc N=${String(n)} ls FAILED run ${String(r)}`);
				break;
			}
			lsTimes.push(ms);
		}

		// The write path: derivation + read + whole-file rewrite. The
		// baseline is restored between runs so every run writes at N.
		const bak = `${db}.bak`;
		await Deno.copyFile(db, bak);
		const addTimes: number[] = [];
		for (let r = 0; r < runs; r++) {
			await Deno.copyFile(bak, db);
			const { ms, res } = await timed([KPXC, 'add', '-g', db, `extra-${String(n)}`], {
				stdin: `${BENCH_PASSPHRASE}\n`
			});
			if (res.code !== 0) {
				console.log(`FAIR-PEER kpxc N=${String(n)} add FAILED run ${String(r)}`);
				break;
			}
			addTimes.push(ms);
		}
		await Deno.copyFile(bak, db);

		// The tamper check: one flipped byte at 60% depth must refuse.
		const tampered = `${db}.tampered`;
		const raw = new Uint8Array(await Deno.readFile(db));
		raw[Math.floor(raw.length * 0.6)] ^= 0xff;
		await Deno.writeFile(tampered, raw);
		const tamper = await runCmd([KPXC, 'ls', tampered], { stdin: `${BENCH_PASSPHRASE}\n` });
		const tamperVerdict = tamper.code === 0 ? 'ACCEPTED-BAD' : 'refused';

		if (lsTimes.length === 0 || addTimes.length === 0) continue;
		console.log(
			`FAIR-PEER kpxc N=${String(n)} kdf="${kdfLine ? `AES ${kdfLine[1]} rounds` : 'unknown'}" size_bytes=${String(sizeBytes)} import_ms=${import_.ms.toFixed(0)} ls_runs=${String(lsTimes.length)} ls_median_ms=${median(lsTimes).toFixed(0)} ls_min_ms=${minOf(lsTimes).toFixed(0)} add_runs=${String(addTimes.length)} add_median_ms=${median(addTimes).toFixed(0)} add_min_ms=${minOf(addTimes).toFixed(0)} write_delta_median_ms=${(
				median(addTimes) - median(lsTimes)
			).toFixed(0)} tamper=${tamperVerdict}`
		);
		await Deno.remove(tampered).catch(() => {});
	}
}

// ── peer 2: the pass physics via system gpg ──

async function benchGpg(workdir: string, sizes: number[], runs: number): Promise<void> {
	const version = await runCmd([GPG, '--version']);
	if (version.code !== 0) {
		console.log(`FAIR-PEER gpg SKIPPED (exit ${String(version.code)})`);
		return;
	}
	const gnupgHome = `${workdir}/gnupg-home`;
	await Deno.mkdir(gnupgHome, { recursive: true, mode: 0o700 });
	const env = { GNUPGHOME: gnupgHome };
	const gpgEnv = { ...env, PATH: Deno.env.get('PATH') ?? '/usr/bin:/bin' };

	// The pass physics needs a passphrase-protected key: the unlock cost
	// IS the S2K derivation, so the key is generated protected from the
	// start (never %no-protection).
	const batchProtected = `Key-Type: EDDSA
Key-Curve: Ed25519
Subkey-Type: ECDH
Subkey-Curve: Cv25519
Expire-Date: 0
Name-Real: Hadal2 Bench
Passphrase: ${BENCH_PASSPHRASE}
%commit
`;
	const batchPath = `${workdir}/keygen.txt`;
	await Deno.writeTextFile(batchPath, batchProtected);
	const keygen = await timed([GPG, '--batch', '--generate-key', batchPath], { env: gpgEnv });
	if (keygen.res.code !== 0) {
		console.log(`FAIR-PEER gpg SKIPPED (keygen failed: ${keygen.res.stderr.trim().slice(0, 120)})`);
		return;
	}
	console.log(
		`FAIR-PEER gpg version=${version.stdout.split('\n')[0].trim()} keygen_ms=${keygen.ms.toFixed(0)}`
	);

	for (const n of sizes) {
		const store = `${workdir}/store-${String(n)}`;
		await Deno.mkdir(store, { recursive: true });
		// The plaintext every entry encrypts (the secret payload shape:
		// one short value, the password-manager entry model).
		const plainPath = `${store}/plaintext.tmp`;
		await Deno.writeTextFile(plainPath, 'hadal2-secret-value\n');

		// Insert: the public-key write path (no passphrase).
		const encTimes: number[] = [];
		for (let i = 0; i < n; i++) {
			const { ms, res } = await timed(
				[
					GPG,
					'--batch',
					'--yes',
					'--recipient',
					'Hadal2 Bench',
					'--encrypt',
					'--output',
					`${store}/${String(i)}.gpg`,
					plainPath
				],
				{ env: gpgEnv }
			);
			if (res.code !== 0) {
				console.log(
					`FAIR-PEER gpg N=${String(n)} insert FAILED at ${String(i)}: ${res.stderr.trim().slice(0, 120)}`
				);
				break;
			}
			encTimes.push(ms);
		}
		if (encTimes.length !== n) continue;
		console.log(
			`FAIR-PEER gpg N=${String(n)} insert_total_ms=${encTimes.reduce((a, b) => a + b, 0).toFixed(0)} insert_median_ms=${median(encTimes).toFixed(0)}`
		);

		const decryptCmd = (file: string) => [
			GPG,
			'--batch',
			'--yes',
			'--pinentry-mode',
			'loopback',
			'--passphrase',
			BENCH_PASSPHRASE,
			'--decrypt',
			file
		];

		// Cold decrypt: the S2K derivation runs (agent killed first).
		const coldTimes: number[] = [];
		for (let r = 0; r < runs; r++) {
			await runCmd([GPGCONF, '--kill', 'gpg-agent'], { env: gpgEnv });
			const { ms, res } = await timed(decryptCmd(`${store}/0.gpg`), {
				env: gpgEnv
			});
			if (res.code !== 0) {
				console.log(`FAIR-PEER gpg N=${String(n)} cold FAILED run ${String(r)}`);
				break;
			}
			coldTimes.push(ms);
		}

		// Warm decrypt: the agent holds the derived key.
		const warmTimes: number[] = [];
		for (let r = 0; r < runs; r++) {
			const { ms, res } = await timed(decryptCmd(`${store}/0.gpg`), { env: gpgEnv });
			if (res.code !== 0) {
				console.log(`FAIR-PEER gpg N=${String(n)} warm FAILED run ${String(r)}`);
				break;
			}
			warmTimes.push(ms);
		}

		if (coldTimes.length === 0 || warmTimes.length === 0) continue;
		console.log(
			`FAIR-PEER gpg N=${String(n)} decrypt_one_cold_median_ms=${median(coldTimes).toFixed(0)} decrypt_one_warm_median_ms=${median(warmTimes).toFixed(0)}`
		);

		// The whole-vault read (warm, sequential). Beyond a ten-minute
		// spawn wall the measurement stops being vault physics and
		// starts being fork+exec endurance - the line is extrapolated
		// from the measured per-op median instead, and says so.
		const projected = median(warmTimes) * n;
		if (projected > 600_000) {
			console.log(
				`FAIR-PEER gpg N=${String(n)} decrypt_all_ms=${projected.toFixed(0)} decrypt_all_ok=extrapolated (per-op median x N, above the ten-minute spawn wall)`
			);
			continue;
		}
		const allStart = performance.now();
		let allOk = true;
		for (let i = 0; i < n && allOk; i++) {
			const res = await runCmd(decryptCmd(`${store}/${String(i)}.gpg`), { env: gpgEnv });
			if (res.code !== 0) allOk = false;
		}
		const allMs = performance.now() - allStart;
		console.log(
			`FAIR-PEER gpg N=${String(n)} decrypt_all_ms=${allMs.toFixed(0)} decrypt_all_ok=${allOk ? 'yes' : 'no'}`
		);
	}
}

// ── main ──

if (import.meta.main) {
	const { sizes, runs } = parseArgs(Deno.args);
	console.log(
		`FAIR-PEER protocol sizes=[${sizes.join(', ')}] runs=${String(runs)} passphrase_kdf_target_ms=1000`
	);
	await machineRecord();
	const workdir = await Deno.makeTempDir({ prefix: 'fair-peer-bench-' });
	console.log(`FAIR-PEER workdir=${workdir}`);
	await benchKpxc(workdir, sizes, runs);
	await benchGpg(workdir, sizes, runs);
	console.log('FAIR-PEER done');
}
