// The Funniest Excuse You Overslept With — make.fun entry
// Writes a one-line oversleeping excuse (max 120 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I set three alarms, but my dreams held a meeting and voted unanimously to snooze my entire life.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse);
