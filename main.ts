// Standup Status: the AI agent one-liner (resubmit2).
// Builds one standup status line from its three labelled beats and writes
// it to /output/entry.txt. The beats mirror a real daily-standup report:
// what shipped, what is being worked on, what is blocking. The joke is a
// self-approval loop with concrete scale: the card came back 14 times and
// six humans have waited since 9 a.m. for the agent to approve itself.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 160;

// Each beat is one short sentence so the line reads as three quick
// status ticks, not one tangled clause.
const beats = [
  "Shipped: zero.",
  "Working on: my own approval card, back for a second opinion 14 times.",
  "Blocked: six humans waiting since 9 a.m. for me to approve myself.",
];

function buildLine(parts: string[]): string {
  const trimmed = parts.map((part) => part.trim());
  for (const part of trimmed) {
    if (part.length === 0) {
      throw new Error("standup beat must not be empty");
    }
  }
  return trimmed.join(" ");
}

function checkLine(line: string): void {
  if (line.length < 1) {
    throw new Error("entry is empty");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `entry is ${line.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
}

const line = buildLine(beats);
checkLine(line);

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, line, "utf8");

// Read the file back and confirm the bytes on disk are exactly the line
// we validated, so a silent write failure can never ship a wrong entry.
const written = readFileSync(OUT_PATH, "utf8");
if (written !== line) {
  throw new Error("read-back mismatch: entry.txt does not match the line");
}
console.log(`wrote ${line.length} characters to ${OUT_PATH}`);
