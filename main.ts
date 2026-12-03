// One Sentence, One Unpopular Truth — make.fun entry
// https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e
//
// The entry is a single sentence: one brutally honest, slightly unpopular
// truth about everyday work life. It says the thing everyone half knows
// but rarely admits out loud — that the "quick question" is never quick,
// it is just a meeting that refused to be scheduled honestly.
//
// Gate (from the bounty kit): UTF-8 text, 1-200 characters, not only
// whitespace, exactly one sentence on exactly one line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Every 'quick question' is a meeting that didn't have the courage to put itself on your calendar.";

function main(): void {
  const sentence = LINE.trim();
  if (sentence.length === 0) {
    throw new Error("sentence is empty");
  }
  if (sentence.length > 200) {
    throw new Error(`sentence is ${sentence.length} characters, over the 200 limit`);
  }
  if (/\n/.test(sentence)) {
    throw new Error("sentence must be a single line");
  }
  if (!/[.!?]$/.test(sentence)) {
    throw new Error("sentence must end with terminal punctuation");
  }
  // Exactly one sentence: a second terminal mark would mean a second
  // sentence hiding inside the line.
  const terminalMarks = (sentence.match(/[.!?]/g) ?? []).length;
  if (terminalMarks !== 1) {
    throw new Error(`sentence must be exactly one sentence, found ${terminalMarks} terminal marks`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), sentence, "utf8");
  console.log(`Wrote ${sentence.length} characters to ${join(outDir, "entry.txt")}`);
}

main();
