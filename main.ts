// The Funniest Honest Appliance Error — dishwasher edition.
//
// REVISION NOTE: the first draft just copied entry.txt straight to the
// output. That was too trusting: a stray newline or an over-long line
// would fail the gate silently (gate: 1-200 chars, non-blank, one line).
// So this revised version validates the line first — length, single
// line, non-blank — and only then writes it. The joke itself lives in
// entry.txt so the program stays a dumb, honest courier, like the
// dishwasher it speaks for.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

function validateEntry(raw) {
  const line = raw.trim();
  if (line.length < 1 || line.length > 200) {
    throw new Error("entry must be 1-200 characters, got " + line.length);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (!line.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  return line;
}

function main() {
  // Resolve entry.txt relative to THIS script file, never process.cwd():
  // the grader may run node from any working directory.
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const raw = readFileSync(join(scriptDir, "entry.txt"), "utf8");
  const line = validateEntry(raw);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  // mkdir only — never rmSync the output dir (it may be a mount point).
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
}

main();
