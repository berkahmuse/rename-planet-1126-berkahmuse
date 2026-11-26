// Rename the Planet — entry for @berkahmuse (make.fun)
// Deterministic: writes one fixed line to /output/entry.txt.
// No network, no randomness, no environment secrets.
// The line is 122 characters (gate: 1-200), written with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Venus is now 'The Ex': it spins backwards, its day outlasts its year, and it's still the hottest thing you'll never touch.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
