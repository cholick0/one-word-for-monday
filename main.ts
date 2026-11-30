// One Word for Monday — make.fun bounty
// u-jackxyz72-one-word-for-monday-b652034d
//
// The entry is a single word offered as the new name of Monday.
// It is written to <output dir>/entry.txt, where the output dir is
// MAKEFUN_OUTPUT_DIR when set, otherwise /output (the grader sandbox).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The word: Dayone.
// Monday is the first day of the working week, and "Dayone" names it
// for exactly what it is — the first day — the way old day-names are
// built (Moon-day, Sun-day). It is a coined name, not a description, a
// mood or a joke: it reads printed on a calendar as a day's name, is
// brisk rather than gloomy, is easy to say out loud and to remember
// after hearing it once, and it slides into ordinary sentences wherever
// Monday would go ("See you on Dayone", "Dayone morning", "Happy
// Dayone!"). Shorter and more ownable than "Kickoff", which names an
// event rather than a day.
const WORD = "Dayone";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
