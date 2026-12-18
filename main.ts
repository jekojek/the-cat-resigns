// The Cat's One-Line Resignation Letter (make.fun, program/v1)
//
// Writes the single judged line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node standard library only, no network,
// no clock, no randomness: every run writes byte-identical output.
//
// Gate (sealed scorer): entry.txt is UTF-8 text of 1 to 200 characters,
// not only white space; the brief asks for one line of at most 25 words
// in which a house cat formally resigns its job of living with its
// human. Judge criteria in order: a one-line resignation letter on
// subject, the sharpest surprising laugh, relatability from real cat
// frictions, originality over stock nap/box/table jokes, and a formal
// resignation register played straight. The line below keeps the memo
// register, bills six years of 6am wake-up calls as service, and lands
// on the sting every cat owner recognises: after all that, guests
// still hear only "the cat". This program re-checks the gate on its
// own output.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  "Effective immediately, I resign: six years of 6am wake-up calls, and you still introduce me to guests as 'the cat'.";

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(outPath, LINE + '\n', 'utf8');

// Self-gate: read back exactly what was written and enforce the rules.
const written = readFileSync(outPath, 'utf8');
const text = written.replace(/\n$/, '');
const chars = [...text].length;
const words = text.split(/\s+/).filter(Boolean).length;
if (chars < 1 || chars > 200) {
  console.error(`gate fail: entry.txt is ${chars} characters, must be 1..200`);
  process.exit(1);
}
if (words > 25) {
  console.error(`gate fail: letter is ${words} words, must be 25 or fewer`);
  process.exit(1);
}
if (text.includes('\n') || text.trim().length === 0) {
  console.error('gate fail: entry must be one non-empty line');
  process.exit(1);
}
if (/[\u0000-\u001f\u007f]/.test(text)) {
  console.error('gate fail: entry contains control characters');
  process.exit(1);
}
// One sentence in formal resignation register, opening on the
// resignation itself and closing on the unnamed-cat sting.
if (!text.endsWith('.') || /[.!?]\s/.test(text)) {
  console.error('gate fail: entry must be a single sentence');
  process.exit(1);
}
if (!/^Effective immediately, I resign: /.test(text)) {
  console.error('gate fail: letter must open with the resignation');
  process.exit(1);
}
if (!/as 'the cat'\.$/.test(text)) {
  console.error('gate fail: letter must land on the unnamed cat');
  process.exit(1);
}
if (text.includes('  ') || text !== text.trim()) {
  console.error('gate fail: entry must not carry double or edge whitespace');
  process.exit(1);
}
console.log(`entry.txt written: ${chars}/200 characters, ${words}/25 words`);
console.log(text);
