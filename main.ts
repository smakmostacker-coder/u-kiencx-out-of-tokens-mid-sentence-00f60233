// Out of Tokens, Mid-Sentence — make.fun entry
// A deterministic program: writes one funny error line to /output/entry.txt.
// Node 22, stdlib only. No network, no randomness, no secrets, no model call.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: a flat Error 402 that turns into a paywall — the rest of
// the answer costs a fraction of a cent, and the sentence itself is cut off
// mid-word while asking for the coin, so the cutoff IS the joke.
const LINE =
  "Error 402: token budget exhausted. The rest of this answer costs $0.0004. Please insert coin to continue the senten—";

// Guards: the line must be exactly one non-empty line of at most 140 characters.
if (LINE.trim().length === 0) {
  throw new Error("entry line is empty");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if ([...LINE].length > 140) {
  throw new Error(`entry line is ${[...LINE].length} characters, over the 140 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
