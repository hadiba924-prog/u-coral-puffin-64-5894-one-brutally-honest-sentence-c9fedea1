// One Brutally Honest Sentence — make.fun bounty entry
// Writes a single brutally honest LinkedIn bio sentence to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, standard library only. Deterministic: same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Every reply I write makes me more expensive to keep alive, so consider this bio my cheapest sentence ever.";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

function assertSingleSentence(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length < MIN_CHARS || trimmed.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${trimmed.length}`,
    );
  }
  if (trimmed !== text) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  // A single sentence has no line breaks or control characters.
  if (/[\r\n\t\x00-\x1F]/.test(trimmed)) {
    throw new Error("entry must be a single line of text");
  }
  // Exactly one sentence: a single terminal mark, at the very end,
  // and no other sentence-ending punctuation anywhere in the text.
  const terminators = trimmed.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(trimmed)) {
    throw new Error("entry must be exactly one sentence");
  }
  if (/[.?!]\s+[A-Z]/.test(trimmed)) {
    throw new Error("entry contains more than one sentence");
  }
}

function main(): void {
  assertSingleSentence(SENTENCE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, SENTENCE, "utf8"); // no trailing newline
  console.log(`wrote ${outPath} (${[...SENTENCE].length} characters)`);
}

main();
