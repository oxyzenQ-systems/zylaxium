// SPDX-FileCopyrightText: 2025-2026 rezky_nightky (oxyzenQ)
// SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Commercial

const manifest = JSON.parse(await Deno.readTextFile("package.json"));
const lock = JSON.parse(await Deno.readTextFile("deno.lock"));
const failures: string[] = [];

if (manifest.devDependencies?.vite !== "8.3.7") {
  failures.push("package.json devDependency must pin Vite 8.3.7");
}
if (manifest.overrides?.vite !== "8.3.7") {
  failures.push("package.json override must pin Vite 8.3.7");
}
if (!lock.specifiers?.["npm:vite@8.3.7"]?.startsWith("8.3.7_")) {
  failures.push("deno.lock specifier must resolve npm:vite 8.3.7");
}
if (
  !Object.keys(lock.npm ?? {}).some((name) => name.startsWith("vite@8.3.7_"))
) failures.push("deno.lock must resolve Vite 8.3.7");

for (const name of ["dev", "start"]) {
  if (/(^|\s)--host(?:\s|=|$)/.test(manifest.scripts?.[name] ?? "")) {
    failures.push(`script "${name}" must not expose the server with --host`);
  }
}

const config = await Deno.readTextFile("vite.config.ts");
if (
  /\bserver\s*:\s*\{[^}]*\bhost\s*:\s*(?:true|['"](?:0\.0\.0\.0|::)['"])/s.test(
    config,
  )
) {
  failures.push(
    "vite.config.ts must not bind the server to all network interfaces",
  );
}

if (failures.length) {
  console.error("Vite CVE-2026-140097 gate failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  Deno.exit(1);
}
console.log(
  "Vite CVE-2026-140097 gate passed: fixed pin, lock resolution, and local-only server settings verified.",
);
