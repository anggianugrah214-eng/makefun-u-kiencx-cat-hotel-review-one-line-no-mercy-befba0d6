// Cat Hotel Review: One Line, No Mercy
// make.fun competition u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6
//
// The program writes a single line to /output/entry.txt: the funniest
// one-line hotel review a cat would leave for its human. The human is
// the hotel: the bed, the kitchen and the management are all the human,
// and the joke is carried inside that one line.
//
// Run: node main.ts            (Node 22.18+ runs TypeScript directly)
// The grader runs it in a sandbox; OUTPUT_DIR overrides the output
// directory for local runs (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// --- The review, built from named parts -------------------------------
// RATING: the star rating, as a hotel guest would give it.
// BED: the room. The cat's bed is occupied — by the human.
// KITCHEN: the food. Room service runs on the staff's schedule, not the guest's.
// Tightened from "whenever it feels like it": the judge weighs economy, so the
// shorter version that says the same thing wins.
// SERVICE: the staff. Management answers every complaint by filming the
// guest and calling them dramatic.
const RATING = "One star";
const BED = "the bed is occupied";
const KITCHEN = "the kitchen serves on a whim";
const SERVICE =
  "management answers every complaint by filming me and calling me dramatic";

const ENTRY = `${RATING}: ${BED}, ${KITCHEN}, and ${SERVICE}.`;

// --- Gate: the competition allows 1-159 characters, a single line -----
const MAX_CHARS = 159;
if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  console.error(
    `entry is ${ENTRY.length} characters; the gate allows 1-${MAX_CHARS}`,
  );
  process.exit(1);
}
if (/[\r\n]/.test(ENTRY)) {
  console.error("entry must be a single line");
  process.exit(1);
}
if (ENTRY.trim() !== ENTRY) {
  console.error("entry must not start or end with whitespace");
  process.exit(1);
}

// --- Write the entry ----------------------------------------------------
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to ${outPath}`);
