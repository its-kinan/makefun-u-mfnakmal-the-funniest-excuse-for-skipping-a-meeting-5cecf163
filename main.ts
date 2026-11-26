// The Funniest Excuse for Skipping a Meeting — make.fun program/v1 entry.
// Writes a single razor-sharp excuse line to /output/entry.txt.
// Deterministic: one fixed string, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I already attended this exact meeting in a past life. Nothing changed, so I'm sitting this reincarnation out.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
