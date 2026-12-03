// make.fun entry for "One Line Only: The Late-for-Work Excuse".
// The excuse is written like a police report about a deceased witness,
// which is why it sounds almost credible. The deadpan register does the
// persuading: stated flatly, as fact, it dares the boss to be the one who
// laughs at a death in the family — the family of household appliances.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "My alarm clock died in the night — the only witness to my punctuality, gone before it could testify.";

if (TEXT.length < 1 || TEXT.length > 120) {
  throw new Error(`entry must be 1-120 characters, got ${TEXT.length}`);
}
if (TEXT.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote entry.txt (${TEXT.length} characters)`);
