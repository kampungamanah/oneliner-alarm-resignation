// Your Alarm Clock's Resignation Letter, In One Line — make.fun entry
// Writes a single original line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when that is set).
// The gate allows 1–199 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Dear Sir, I resign effective tomorrow: in nine years you have snoozed me 4,380 times, so please direct all future 6:00 a.m. wake-ups to the sun, who has agreed to cover my shift.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
