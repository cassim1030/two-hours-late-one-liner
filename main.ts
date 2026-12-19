// Two Hours Late, One Perfect Excuse (refactored)
// slug: u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "boss i'm sorry, i got dressed at 8, sat down to tie my shoes, and woke up at 10 still holding one shoe. omw!!";

function validate(text: string): { chars: number; words: number } {
  const chars = [...text].length;
  const words = text.trim().split(/\s+/).length;
  const ok = chars >= 1 && chars <= 180 && words <= 25 && !text.includes("\n");
  if (!ok) throw new Error(`gate failed: ${chars} chars, ${words} words`);
  return { chars, words };
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
}

const stats = validate(ENTRY);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
console.log(`entry.txt written: ${stats.chars} chars, ${stats.words} words`);
