// main.ts — One Sentence That Fixes Coding Agents (make.fun)
// Writes one system-prompt line, under 200 characters, to output/entry.txt.
// The scorer reads /output/entry.txt, so also write there when that
// directory is available, and honour MAKEFUN_OUTPUT_DIR when it is set.
// Run: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SENTENCE =
  "Before calling any library function, read the installed version's documentation and quote the exact signature you will use; never invent an API from memory.";

// Self-check: the gate requires UTF-8 text of 1 to 200 characters,
// not only white space, and the brief asks for one sentence.
if ([...SENTENCE].length < 1 || [...SENTENCE].length > 200) {
  throw new Error(`Sentence must be 1-200 characters, got ${[...SENTENCE].length}`);
}
if (SENTENCE.trim().length === 0 || SENTENCE.split("\n").length !== 1) {
  throw new Error("Sentence must be a single non-blank line");
}

const root = dirname(fileURLToPath(import.meta.url));
const outDirs = [join(root, "output")];
if (process.env.MAKEFUN_OUTPUT_DIR) outDirs.push(process.env.MAKEFUN_OUTPUT_DIR);
outDirs.push("/output");
for (const dir of outDirs) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), SENTENCE + "\n", "utf8");
    console.log(`Wrote ${SENTENCE.length} characters to ${join(dir, "entry.txt")}`);
  } catch (err) {
    console.log(`Skipped ${dir}: ${err instanceof Error ? err.message : String(err)}`);
  }
}
