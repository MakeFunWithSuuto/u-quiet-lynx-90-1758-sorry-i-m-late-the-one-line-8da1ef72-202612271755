import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 160;

const EXCUSE =
  "Sorry for the late reply. Three days ago I asked my neighbor how his knee was and he went inside for the X-rays.";

function writeExcuse(targetPath: string, line: string): void {
  const trimmed = line.trim();
  if (trimmed.length === 0 || trimmed.length > MAX_CHARS) {
    throw new Error(`Excuse length ${trimmed.length} outside 1..${MAX_CHARS}`);
  }
  mkdirSync(dirname(targetPath), { recursive: true });
  writeFileSync(targetPath, trimmed, "utf8");
}

writeExcuse(OUTPUT_PATH, EXCUSE);
