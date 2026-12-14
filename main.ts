// What Your Phone Battery Really Thinks of You — make.fun entry.
// One line, 25 words or fewer, in the voice of a battery at 3%.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  'I\'m at 3%. Your screen-time report said 9 hours 14 minutes, and you tapped "remind me tomorrow." It\'s tomorrow.';

if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
const words = line.trim().split(/\s+/).length;
if (words > 25) {
  throw new Error(`entry line is ${words} words; the cap is 25`);
}

// Resolve from this file's own location (or the harness-provided bot dir),
// never from the process working directory: the grader runs with cwd /.
const here = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", { mode: 0o644 });

console.log(line);
console.log(`words: ${words}, chars: ${line.length}`);
