// Friday 5 PM Hotfix: the sharpest one-line commit message — make.fun entry
// Writes one git commit subject line for a Friday 5 PM production hotfix.
//
// The line: a real commit subject, conventional "fix:" prefix, naming
// exactly what broke (checkout double-charging customers) and that it is
// fixed, with the Friday-deploy detail supplying the wit from the hour
// itself — no pun bolted on, no exclamation mark, no ticket noise.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "fix: stop checkout from double-charging customers on Friday deploys";

function main(): void {
  const text = ENTRY.trim();

  if (text.length < 1 || text.length > 100) {
    throw new Error(`entry must be 1-100 characters, got ${text.length}`);
  }

  // A real commit subject: one line, no trailing period, no exclamation
  // mark doing the work of precision, and no ticket noise like JIRA-123.
  if (text.includes("\n") || text.endsWith(".") || text.includes("!")) {
    throw new Error("entry must be a single commit subject line");
  }
  if (/[A-Z]+-\d+/.test(text)) {
    throw new Error("entry must not carry ticket noise");
  }

  // It has to read as a Friday 5 PM production hotfix: it names what
  // broke and that it is fixed, and it carries the hour in it.
  if (!text.toLowerCase().includes("friday")) {
    throw new Error("entry must be about the Friday hotfix");
  }
  if (!text.toLowerCase().startsWith("fix:")) {
    throw new Error("entry must be a fix commit subject");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${text.length} chars to ${outPath}`);
}

main();
