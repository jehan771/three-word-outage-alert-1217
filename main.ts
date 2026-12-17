// The Funniest Three-Word Production Outage Alert
// One line, at most 140 characters: exactly three words before the
// parenthesis, then a brief parenthetical reason. Deterministic output.

const alert = "Backup Was Decorative";
const reason = "screenshot restored successfully";
const line = `${alert} (${reason})`;

// Form gate, checked before writing: exactly three words before "(",
// a non-empty parenthetical, a single line within the character limit.
const beforeParen = line.slice(0, line.indexOf("(")).trim();
const wordCount = beforeParen.split(/\s+/).filter(Boolean).length;
if (wordCount !== 3) {
  throw new Error(`expected exactly 3 words before parenthesis, got ${wordCount}`);
}
if (!/^[^()]+\([^()]+\)$/.test(line)) {
  throw new Error("expected: three words followed by one parenthetical");
}
if (line.includes("\n") || line.length < 1 || line.length > 140) {
  throw new Error(`line must be 1-140 characters on one line, got ${line.length}`);
}

import { mkdirSync, writeFileSync } from "node:fs";

// Write the single line to /output/entry.txt (no trailing newline,
// so the file is exactly the alert the judge reads).
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
