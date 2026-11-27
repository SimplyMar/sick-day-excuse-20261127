// Writes a single-line sick-day excuse (1..200 UTF-8 code points) to /output/entry.txt.
// Offline, deterministic, zero external dependencies.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CODE_POINTS = 200;

const EXCUSE =
  "Sorry, out sick today. I ate the unlabeled yogurt from the office fridge yesterday, and judging by my stomach, it was bait.";

function formatExcuse(raw: string): string {
  const line = raw.trim();
  if (line.length === 0 || /[\r\n]/.test(line)) {
    throw new Error("Excuse must be a single non-empty line");
  }
  const codePoints = [...line].length;
  if (codePoints < 1 || codePoints > MAX_CODE_POINTS) {
    throw new Error(`Excuse is ${codePoints} code points; must be 1..${MAX_CODE_POINTS}`);
  }
  return line;
}

function writeEntry(path: string, content: string): void {
  mkdirSync(dirname(path), { recursive: true, mode: 0o755 });
  writeFileSync(path, content, { encoding: "utf8", mode: 0o644 });
  try {
    chmodSync(path, 0o644);
  } catch {
    // Ignore on platforms without POSIX mode bits.
  }
}

writeEntry(OUTPUT_PATH, formatExcuse(EXCUSE));