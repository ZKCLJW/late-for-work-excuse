// One Line Only: The Late-for-Work Excuse Contest — entry program.
//
// Writes exactly one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node standard library only; offline; deterministic.
// The line is the whole entry: the alarm clock died in the night — and took
// the only witness to the speaker's punctuality with it. Every late excuse
// blames traffic; this one stages a small murder mystery instead, and the
// victim was the only character who could have cleared the defendant's name.
// The joke lands because it is told deadpan, like a police report: no
// pleading, no over-explaining — just an alibi that is impossible to refute
// precisely because the one piece of corroborating evidence no longer exists.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text itself. Do not edit without re-checking the gate:
// 1..120 characters, a single line, not only whitespace.
const TEXT =
  "My alarm clock died in the night — the only witness to my punctuality, gone before it could testify.";

const LIMIT = 120;

function validate(text: string): number {
  const points = [...text].length;
  if (points < 1 || points > LIMIT) {
    throw new Error(`entry.txt must be 1..${LIMIT} characters, got ${points}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  return points;
}

function main(): void {
  const points = validate(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
  console.log(`wrote entry.txt (${points} characters)`);
}

main();
