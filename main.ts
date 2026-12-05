// The excuse you blurt out after wiping production.
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Deterministic: the same 82 characters on every run, no input, no clock, no network.
//
// The line is assembled from its two beats — the reassurance up front, then the
// punchline that staging survived — and validated against the gate (1-140 chars,
// not only whitespace) before anything is written.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BEATS: string[] = [
  "Relax, I only deleted the production database,",
  "the staging one is completely fine.",
];

function excuse(): string {
  return BEATS.join(" ");
}

function check(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  const line = excuse();
  check(line);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

main();
