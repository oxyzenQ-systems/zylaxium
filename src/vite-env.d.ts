// SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
// SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

/// <reference types="vite/client" />

declare module 'virtual:changelog-latest' {
	import type { ChangelogSection } from '#lib/utils/changelog.ts';

	export interface ChangelogLatest {
		/** The app version the payload was resolved for at build time. */
		version: string;
		/** The release sections served, newest first: the git tag
		 *  window (night-mclaren-720s) with the current-version lead
		 *  first while it sits ahead of the newest tag, falling back
		 *  to the CHANGELOG.md record when no git exists. */
		history: ChangelogSection[];
		/** The tag count the window shows (0 on the ledger fallback). */
		shown: number;
		/** True when the repo holds more tags than the window shows -
		 *  the UI then offers the "see all tags on GitHub" link. */
		truncated: boolean;
	}

	export const changelogLatest: ChangelogLatest;
}

declare module '*?worker&inline' {
	const workerConstructor: new () => Worker;
	export default workerConstructor;
}
