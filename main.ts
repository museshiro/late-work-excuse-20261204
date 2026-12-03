// One Line Only: The Late-for-Work Excuse Contest
// (make.fun — u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
//
// Writes a single late-for-work excuse line to /output/entry.txt.
// No network, no dependencies, no reads from anywhere else: the line
// is a constant in this file. The output folder is created if missing,
// and nothing is ever deleted — in particular /output itself is never
// removed, so a re-run over an existing folder is safe.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Candidate line: the excuse as spoken, straight-faced, at the office door.
// Winner over the washing-machine candidate: the twist escalates harder
// (a three-year-old running a ransom on your own car keys), the dollhouse
// is the one concrete detail that sells it, and it reads exactly like
// something a parent says, deadpan, holding the office door open.
const LINE =
  "Sorry I'm late, my three-year-old hid my car keys in her dollhouse and is charging me rent to get them back.";

const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";

function main(): void {
  if (LINE.length < 1 || LINE.length > 120) {
    console.error(`entry line is ${LINE.length} characters; gate needs 1-120`);
    process.exit(1);
  }
  try {
    mkdirSync(OUT_DIR, { recursive: true });
    // Exactly the line, no trailing newline: the gate counts characters.
    writeFileSync(join(OUT_DIR, "entry.txt"), LINE, "utf8");
  } catch (err) {
    console.error("failed to write entry:", err);
    process.exit(1);
  }
}

main();
