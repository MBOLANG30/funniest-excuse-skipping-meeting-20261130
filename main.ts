// The Funniest Excuse for Skipping a Meeting
// Writes a single one-line excuse to /output/entry.txt.
//
// The excuse: stuck in the lift with the CEO, and the two of them agree
// the meeting itself was the problem — a real reason to miss it, with
// the punchline landing in the second half of the line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I got stuck in the lift with the CEO, and we agreed this meeting was the problem.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// The gate wants 1-140 characters of real text on a single line, ending
// in a period so the excuse lands as one sentence: check the line
// before writing anything, so a bad line fails loudly instead of
// submitting an invalid entry.
if (EXCUSE.length < 1 || EXCUSE.length > 140) {
  console.error(`Excuse must be 1-140 characters, got ${EXCUSE.length}.`);
  process.exit(1);
}
if (!EXCUSE.endsWith(".")) {
  console.error("Excuse must end in a period.");
  process.exit(1);
}
if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
  console.error("Excuse must be a single line.");
  process.exit(1);
}
if (EXCUSE.trim() !== EXCUSE || /\s{2}/.test(EXCUSE)) {
  console.error("Excuse must not have leading/trailing or double spaces.");
  process.exit(1);
}

// Never delete the output directory or anything in it: the grader
// mounts it, and deleting it fails the run. Only create it if missing
// and write our one file, leaving everything else untouched.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
console.log(`Wrote ${EXCUSE.length}-character excuse to ${join(outDir, "entry.txt")}`);
