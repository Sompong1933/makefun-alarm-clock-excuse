// Entry for make.fun's "The Alarm Clock's Funniest Excuse" bounty.
// The excuse itself lives in entry.txt; this program validates it against
// the bounty gate (one line, 1-100 characters) and copies it to
// /output/entry.txt, where the judge reads it.
//
// The line (69 chars): the clock eloped with its own snooze button and is
// on honeymoon till noon — a clock-only excuse, no generic "I overslept"
// or "the batteries died" phrasing. The elopement premise is the joke:
// the clock did not fail, it chose love over duty, and the honeymoon
// ending at noon is the punchline's clock-specific clock-out time.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-character entry.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 100) {
  throw new Error(`entry must be at most 100 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
console.log(`Entry validated: ${line.length} chars, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
