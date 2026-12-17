// Two Hours Late, One Perfect Excuse
// slug: u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "boss i'm sorry, i got dressed at 8, sat down to tie my shoes, and woke up at 10 still holding one shoe. omw!!";

function validate(text: string): { chars: number; words: number } {
  const chars = [...text].length;
  const words = text.split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).length;
  if (text.includes("\n")) throw new Error("entry must be one line");
  if (chars < 1 || chars > 180) throw new Error(`gate: ${chars} chars`);
  if (words > 25) throw new Error(`task: ${words} words`);
  return { chars, words };
}

function outputDir(env: NodeJS.ProcessEnv): string {
  return env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
}

const { chars, words } = validate(ENTRY);
const outDir = outputDir(process.env);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`entry.txt written: ${chars} chars, ${words} words`);
