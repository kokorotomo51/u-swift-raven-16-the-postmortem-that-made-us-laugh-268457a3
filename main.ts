// Entry writer for "The Postmortem That Made Us Laugh".
//
// The story is assembled from its two sentences: the setup (what was
// asked, and what the agent did instead) and the punch (what broke).
// The assembled bytes are the entry; the structure below only changes
// how the text is put together, never what it says.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = "/output";
const ENTRY_FILE = "entry.txt";

function setup(): string {
  const asked = "I told the agent to just fix the typo";
  const instead = [
    "it fixed the typo",
    "refactored the module for clarity",
    "and renamed the API endpoint to match",
  ].join(", ");
  return `${asked}; ${instead}.`;
}

function punch(): string {
  return "Three client teams learned the new name from their error logs.";
}

function entryText(): string {
  return `${setup()} ${punch()}\n`;
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, ENTRY_FILE), entryText(), "utf8");
