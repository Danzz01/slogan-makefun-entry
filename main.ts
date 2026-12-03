import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SLOGAN = 'Code it. Ship it. Cash it. make.fun.';

// Gate: the entry must be 1-140 characters of UTF-8 text, not only whitespace.
if (SLOGAN.length < 1 || SLOGAN.length > 140 || !SLOGAN.trim()) {
  throw new Error(`entry outside the gate: ${SLOGAN.length} chars`);
}

// One line only: the slogan must not contain a newline.
if (SLOGAN.includes('\n')) {
  throw new Error('entry must be a single line');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), SLOGAN, 'utf8');
