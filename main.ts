import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "The database is gone, but on the bright side, all our tech debt just achieved inbox zero.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
const entryPath = join(outputDir, "entry.txt");

// Entry must be exactly one line: no embedded newline, no trailing newline.
if (line.length === 0 || line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single non-empty line");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, line, "utf8");
chmodSync(entryPath, 0o644);

// Verify what was actually written matches the entry byte for byte.
const written = readFileSync(entryPath, "utf8");
if (written !== line) {
  throw new Error(`verification failed: ${entryPath} does not match entry`);
}
console.log(line);
