import { mkdirSync, writeFileSync } from "node:fs";

// The alarm clock's own excuse, at most 100 characters: it rang,
// the owner snoozed it, called it a liar, and went back to sleep.
// The excuse itself, not a description of one.
const O = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(O, { recursive: true });
writeFileSync(
  O + "/entry.txt",
  "I rang. You snoozed me, called me a liar, and went back to sleep. I have witnesses."
);
