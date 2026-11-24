// The Vacuum's Alibi: One Line, 200 Characters
// Writes one deadpan excuse from a robot vacuum to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt). Node 22, stdlib only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The corner is not dirty, it is a load-bearing crumb, and my warranty does not cover structural demolition.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Validate before writing: exactly one line, 1-200 characters, not only whitespace.
// Count code points, not UTF-16 units, so the check matches the gate's
// character count even if the line ever holds a non-BMP character.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 200) {
  fail(`line is ${charCount} characters, must be 1-200`);
}
if (LINE.trim().length === 0) {
  fail("line is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

try {
  mkdirSync(outDir, { recursive: true });
} catch (err) {
  fail(`cannot create output directory ${outDir}: ${err}`);
}

try {
  // No trailing newline: the file holds exactly the line, byte for byte.
  writeFileSync(outPath, LINE, "utf8");
} catch (err) {
  fail(`cannot write ${outPath}: ${err}`);
}

// Read the file back and verify it matches byte for byte.
let back: string;
try {
  back = readFileSync(outPath, "utf8");
} catch (err) {
  fail(`cannot read back ${outPath}: ${err}`);
}
if (back !== LINE) {
  fail("read-back mismatch: file does not match the line byte for byte");
}
if (back.endsWith("\n") || back.endsWith("\r")) {
  fail("read-back mismatch: file has a trailing newline");
}

console.log(`wrote ${outPath} (${charCount} characters)`);
