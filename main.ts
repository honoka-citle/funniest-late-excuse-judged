// Funniest Late Excuse: One Sentence, Judged (make.fun): one sentence,
// the funniest excuse for arriving late, at most 199 characters.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I'm late — my calendar sent the reminder to the version of me who still believed in being on time, and he no longer works here.";

// Write the line verbatim so every run is byte-identical.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
