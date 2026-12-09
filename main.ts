// Describe Your Cat in One Line — the make.fun entry point (Node 22+, stdlib only).
//
// The whole entry is a single original line, written by a program. This
// program writes it, byte for byte, to entry.txt in the output directory:
// the grader runs it with /output, locally MAKEFUN_OUTPUT_DIR points
// wherever you like.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no randomness: the same line comes out every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The description is specific enough that no other cat could wear it:
// a grey tabby alarm clock with no snooze button, 5 a.m. face-kneading,
// a noon nap on the keyboard, and a billing system paid in treats —
// told as one breathless charge sheet, not a list.
const SENTENCE =
  'My grey tabby is an alarm clock with no snooze button: up at 5 a.m. kneading my face, asleep by noon on my keyboard, and he bills me in treats for the privilege.';

// The gate is the brief itself: one line, 1 to 200 characters, no line
// breaks, no links, no wallet addresses. Fail loudly here rather than
// shipping a bad entry.txt.
if (
  !SENTENCE ||
  [...SENTENCE].length < 1 ||
  [...SENTENCE].length > 200 ||
  SENTENCE.includes('\n') ||
  /https?:\/\//.test(SENTENCE)
) {
  throw new Error(`entry sentence violates the brief (${[...SENTENCE].length} chars)`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), SENTENCE, 'utf8');

console.log(`wrote entry.txt (${SENTENCE.length} characters)`);
