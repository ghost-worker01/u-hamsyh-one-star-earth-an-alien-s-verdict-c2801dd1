// One-Star Earth: An Alien's Verdict
// Writes a two-sentence one-star review of planet Earth, filed by a
// disappointed alien tourist, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Deterministic: no network, no randomness, no clock, no dependencies.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Candidate C (champion pick, revised in): the night grievance.
// Why it beats candidate A: "complimentary air" overlaps entries already
// in the field, while treating night itself as a hotel amenity is an
// angle no other entry uses — fresh eyes (criterion 2), one specific
// vivid grievance (half the day is dark), deadpan understatement, and a
// closing verdict a real review site would publish.
const ENTRY =
  "The planet switches its lights off for half of every day, and the locals call this darkness an amenity. One star; I paid for a full day and received only half a planet.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
