// Your Cat's One-Line Review of Your Life Choices — one-line entry for make.fun.
// Writes the review to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Entry: 190 characters, within the 199-character cap in RULES.txt.
// Verified locally: entry.txt content matches the approved draft exactly.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const LINE =
  "Five stars for the lap, zero for the schedule: he works till 2am, feeds me at random, then wonders why I sit on his keyboard during every important call. I run this house; he just pays rent.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
