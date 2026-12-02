// The Worst Excuse for Replying k to a Three-Paragraph Message —
// entry for the make.fun bounty of the same name
// (u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
//
// The program writes one vivid one-line excuse to /output/entry.txt:
// the excuse for replying "k" to a three-paragraph message. The gate
// requires UTF-8 text of 1 to 280 characters, not only white space, so
// the program checks its own output against those limits before it
// writes anything — including that the line carries no leading or
// trailing white space and no newline.
//
// The excuse itself: instead of the usual "my thumb panicked" line, it
// escalates the reply into a skywriting job that runs out of sky — a
// concrete, visual scene with a punchline at the end (the lone k is
// still circling the house). Specific, vivid, and nothing like the
// thumb/cat/phone-died excuses that fill the field.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const EXCUSE =
  "I hired a skywriter to answer your three paragraphs properly, but the plane ran out of sky after one letter, so k is circling your house right now.";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

// Validate one candidate line against every condition the gate cares
// about, and throw on the first violation so a bad line can never be
// written. Kept separate from main() so the checks are testable on
// their own and run identically for any line, not just the constant.
function checkLine(line: string): void {
  // The gate counts characters, not bytes, and refuses whitespace-only
  // text, so validate exactly those conditions here — plus the
  // single-line requirement the judge's brief asks for.
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `Excuse is ${line.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate.`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Excuse must not be only white space.");
  }
  // A leading or trailing space is not caught by the whitespace-only
  // check above, yet it would still be written to the entry file:
  // the gate counts it toward the 280-character cap and the judge
  // reads it as part of the line. Reject it here so a stray space
  // can never slip into the submitted text.
  if (line !== line.trim()) {
    throw new Error(
      "Excuse must not start or end with white space: leading or trailing spaces would be counted by the gate and shown to the judge.",
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Excuse must be a single line.");
  }
}

async function main(): Promise<void> {
  checkLine(EXCUSE);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  const outputPath = join(outputDir, "entry.txt");

  await mkdir(outputDir, { recursive: true });
  await writeFile(outputPath, EXCUSE, "utf8");
  console.log(`Wrote ${EXCUSE.length} characters to ${outputPath}`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
