/** A restart popup that admits it chose the worst possible moment to erase your work. */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "Restart required to install updates. We waited until your 40 unsaved tabs explained why nobody got paid. Let's see how much you remember. Restarting now.";

const charCount = Array.from(line).length;
if (
  charCount < 1 || charCount > 199 ||
  line.trim().length === 0 || line !== line.trim() ||
  /[\p{Cc}\p{Zl}\p{Zp}]/u.test(line) ||
  Buffer.from(line, 'utf8').toString('utf8') !== line
) {
  throw new Error('Entry must be valid UTF-8, 1–199 characters, one line, with no control characters or surrounding whitespace.');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line, { encoding: 'utf8' });
console.log(`Characters: ${charCount}`);
console.log(line);
