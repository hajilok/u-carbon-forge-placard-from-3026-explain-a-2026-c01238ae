import { mkdirSync, writeFileSync } from "node:fs";

// One deadpan museum wall card from 3026: a single sentence, UTF-8,
// no trailing newline — exactly what the gate scores.
const ENTRY =
  "Refrigerator water filter, c. 2026: its red light requested replacement every six months, was covered with tape in the second year, and was still lit behind the tape when the house was sold.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, { encoding: "utf8" });
