import { mkdirSync, writeFileSync } from "node:fs";

// One deadpan museum wall card from 3026: a single sentence, 232 chars,
// UTF-8, no trailing newline — exactly what the gate scores.
const ENTRY =
  "The 2026 smart thermostat spent a year learning its household, lowered the heat to nineteen degrees at midnight, and was turned back up by hand every night by the person it had learned from, then logged the override as a preference.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, { encoding: "utf8" });
