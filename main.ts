import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line about deploying on a Friday, capped at 140 characters.
// The joke treats the weekend as settling-in time for the bug and
// Monday's meeting as the appointment everyone already knows is coming.
const LINE =
  "I deployed on Friday so the bug could have the whole weekend to settle in before Monday's meeting about it.";

const MAX_CHARS = 140;

function validate(line: string): string {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry must be a single line without control characters");
  }
  if (!/friday/i.test(line)) {
    throw new Error("entry must actually be about deploying on a Friday");
  }
  return line;
}

const entry = validate(LINE);
const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
