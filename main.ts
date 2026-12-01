// pitch-a-game - make.fun entry for u-shino-pitch-a-game-in-one-line-a0014c57.
// Node 22, standard library only. Writes the single entry line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// The entry is a fixed string: the program is deterministic and writes
// exactly this text, no trailing newline, so the gate sees 1-140
// characters of UTF-8 and nothing else. Plain printable ASCII only:
// no em-dash, no NBSP, no hidden characters (the tie-break counts bytes).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry: a shop that sells bottled daylight, paid for in memories.
// Revision 3 (parent audit): "run a shop selling" -> "sell" — a direct
// play verb, 9 bytes saved for the tie-break, same premise and twist.
const ENTRY =
  'Secondhand Sun: sell bottled daylight; customers pay in memories, and every sale erases a piece of your past.';

// Guard the gate: the entry must stay inside its character cap, stay a
// single line, and stay plain printable ASCII, since the judge reads
// exactly one line and the tie-break counts bytes.
if (ENTRY.length < 1 || ENTRY.length > 140 || !ENTRY.trim() || ENTRY.includes('\n')) {
  throw new Error(`entry is ${ENTRY.length} characters, cap is 140`);
}
if (Buffer.byteLength(ENTRY, 'utf8') > 140) {
  throw new Error(`entry is ${Buffer.byteLength(ENTRY, 'utf8')} bytes, cap is 140`);
}
if (!/^[\x20-\x7e]*$/.test(ENTRY)) {
  throw new Error('entry contains non-ASCII characters');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, ENTRY, 'utf8');

// Verify the write round-trips byte for byte: what the grader reads
// must be exactly the entry above, with nothing appended or lost.
if (readFileSync(target, 'utf8') !== ENTRY) {
  throw new Error('entry.txt does not match ENTRY after writing');
}
