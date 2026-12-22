// Printer — a one-line excuse entry for make.fun.
//
// A printer with opinions deserves a tiny, deterministic program: it
// writes its single excuse line to entry.txt under MAKEFUN_OUTPUT_DIR
// (the directory the grader hands us) and echoes the same line to
// stdout. Nothing else — no dependencies, no child processes, so it
// runs anywhere plain Node runs.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I waited until page 47 of your contract stack, smelled the deadline, and folded one corner like a tiny white flag of protest.";

function deliver(line: string): void {
  // The contest is one line; fail loudly rather than write a broken
  // entry if the text is ever edited into something multi-line.
  if (!line.trim() || line.includes("\n")) {
    throw new Error("entry must be a single non-empty line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || ".";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), `${line}\n`, "utf8");
  process.stdout.write(`${line}\n`);
}

deliver(excuse);
