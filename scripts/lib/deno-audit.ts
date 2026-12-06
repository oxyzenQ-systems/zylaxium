// SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
// SPDX-License-Identifier: AGPL-3.0-only OR Commercial

export interface Advisory {
	name: string;
	severity: string;
	ghsa: string;
	title: string;
	url: string;
	vulnerableVersions: string;
}

const KNOWN_SEVERITIES = new Set(['critical', 'high', 'moderate', 'low']);

export function parseDenoAudit(output: string): Advisory[] {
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
	if (result.code !== 0 && !/Found\s+\d+\s+(?:vulnerability|vulnerabilities)/i.test(stdout)) {
		throw new Error(
			'deno audit failed (exit ' + result.code + '): ' + (stderr || stdout).trim().slice(0, 2000)
		);
	}
	return parseDenoAudit(stdout);
}
