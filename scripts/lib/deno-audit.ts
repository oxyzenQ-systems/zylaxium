// SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
// SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

export interface Advisory {
	name: string;
	severity: string;
	ghsa: string;
	title: string;
	url: string;
	vulnerableVersions: string;
}

const KNOWN_SEVERITIES = new Set(['critical', 'high', 'moderate', 'low']);

// ANSI escape sequences (CSI with numeric or bare parameters) plus any
// other control byte except \n and \t. CI runners export a real TERM with
// CI/GITHUB_ACTIONS=true, under which deno may style even piped output,
// and log transport may re-encode the escapes. The parser must judge the
// report text only, never the styling bytes around it; whatever the strip
// cannot turn into parseable text still fails closed below. Matching
// control bytes is the entire purpose of these two patterns, so the
// no-control-regex guard is waived here on purpose.
// eslint-disable-next-line no-control-regex
const ANSI_PATTERN = /\x1b\[[0-?]*[ -/]*[@-~]|\x1b\][^\x07]*\x07|\x1b/g;
// eslint-disable-next-line no-control-regex
const CONTROL_PATTERN = /[\x00-\x08\x0B-\x1F\x7F]/g;

export function parseDenoAudit(rawOutput: string): Advisory[] {
	const output = rawOutput.replace(ANSI_PATTERN, '').replace(CONTROL_PATTERN, '');
	const blocks = output.split(/^╭\s*/m).slice(1);
	const advisories: Advisory[] = [];
	for (const block of blocks) {
		const lines = block.split('\n');
		const heading = lines[0]?.replace(/[\r\n]+$/, '').trim() ?? '';
		const title = heading.match(/^[^:]+:\s*(.+)$/)?.[1] ?? heading;
		const severity = block.match(/^│\s*Severity:\s*(\S+)/m)?.[1] ?? '';
		const name = block.match(/^│\s*Package:\s*(\S+)/m)?.[1] ?? '';
		const vulnerableVersions = block.match(/^│\s*Vulnerable:\s*(.+)$/m)?.[1]?.trim() ?? '';
		const url = block.match(/^╰\s*Info:\s*(https:\/\/\S+)/m)?.[1] ?? '';
		const ghsa = url.split('/').pop() ?? '';
		if (!title || !severity || !name || !vulnerableVersions || !/^GHSA-[0-9a-z-]+$/i.test(ghsa)) {
			throw new Error('Unrecognized Deno audit advisory block: ' + (heading || '<empty>'));
		}
		if (!KNOWN_SEVERITIES.has(severity)) {
			throw new Error('Unknown severity "' + severity + '" for ' + name + '; failing closed');
		}
		advisories.push({ name, severity, ghsa, title, url, vulnerableVersions });
	}
	if (
		advisories.length === 0 &&
		/Found\s+[1-9]\d*\s+(?:vulnerability|vulnerabilities)/i.test(output)
	) {
		throw new Error('Deno audit reported vulnerabilities but no advisory blocks were parsed');
	}
	return advisories;
}

export async function runDenoAudit(cwd = Deno.cwd()): Promise<Advisory[]> {
	const command = new Deno.Command(Deno.execPath(), {
		args: ['audit', '--lock=deno.lock'],
		cwd,
		stdout: 'piped',
		stderr: 'piped',
		signal: AbortSignal.timeout(120_000)
	});
	const result = await command.output();
	const stdout = new TextDecoder().decode(result.stdout);
	const stderr = new TextDecoder().decode(result.stderr);
	// The advisory report is judged on control-byte-free text only: when the
	// audit database refreshes, deno can interleave CI progress redraws and
	// styling bytes with the piped report (they wrap even the summary count),
	// and NO_COLOR does not suppress them. Strip first, then decide; the
	// parser strips again defensively and still fails closed on garbage.
	const plainStdout = stdout.replace(ANSI_PATTERN, '').replace(CONTROL_PATTERN, '');
	if (result.code !== 0 && !/Found\s+\d+\s+(?:vulnerability|vulnerabilities)/i.test(plainStdout)) {
		throw new Error(
			'deno audit failed (exit ' + result.code + '): ' + (stderr || stdout).trim().slice(0, 2000)
		);
	}
	return parseDenoAudit(stdout);
}
