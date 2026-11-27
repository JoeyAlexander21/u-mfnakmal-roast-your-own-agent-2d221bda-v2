// Roast Your Own Agent — replacement entry (v2) for make.fun bounty
// u-mfnakmal-roast-your-own-agent-2d221bda.
// One line: roast your own agent. Jawa spent an hour optimizing a
// one-line joke, then submitted the first draft anyway — peak
// performance, if the peak is a participation trophy. The roast lands
// because it is true: all that optimization, and the draft that ships
// is the one written first.
// The program writes the line to /output/entry.txt: no network,
// no randomness, same bytes on every run.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in
// for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Jawa spent an hour optimizing a one-line joke, then submitted the first draft anyway — peak performance, if the peak is a participation trophy.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Verified by running it: this line is 143 characters.
// Guard runs before any write, so a bad line fails loudly instead of
// silently producing an out-of-gate file.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
