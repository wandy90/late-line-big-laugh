// Late Line, Big Laugh — a one-line entry for make.fun's
// "Late Line, Big Laugh".
//
// The whole entry is one excuse for being late to work, delivered
// deadpan, the way you'd actually say it to a boss: a bus driver who
// stopped twice for the same old lady — once to help her cross the
// road, and once more so she could cross straight back the way she
// came. This program writes that line, once and unchanged,
// to entry.txt in the output directory, then reads it back and warns
// on stderr if it ever strays outside the gate (1 to 140 characters,
// a single line).
//
// The text is a constant on purpose: the grader runs the program
// twice and expects identical bytes, and an excuse that changes
// between tellings is not an excuse, it is a draft.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late — my bus driver stopped to help an old lady cross the road, then stopped again so she could cross back. She'll vouch for me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");

const written = readFileSync(target, "utf8");
const chars = [...written].length;
if (chars < 1 || chars > 140) {
  console.error(`entry.txt holds ${chars} characters, outside the gate's 1-140`);
} else if (written.includes("\n") || written.trim() !== written) {
  console.error("entry.txt is not one clean line");
} else {
  console.error(`entry.txt handed in: ${chars} characters, one line`);
}
