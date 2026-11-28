// Nest — Household Budget Planner: entrypoint.
//
// Runs with no arguments, exits 0, and writes the app's index.html into the
// output directory the grader names (MAKEFUN_OUTPUT_DIR), or ./out when run
// by hand. Fully deterministic: it copies the shipped site file byte for
// byte, with no network, no clock and no randomness.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "out");

mkdirSync(outDir, { recursive: true });
const html = readFileSync(join(here, "site", "index.html"));
writeFileSync(join(outDir, "index.html"), html);
