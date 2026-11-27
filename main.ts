import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line of advice to my younger self, written for the
// make.fun "One Line to Your Younger Self" bounty.
const ENTRY =
  "Younger me, stop rushing to prove yourself; the detours teach more than the destination, so keep your curiosity, guard your kindness, and trust the slow work to carry you home.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "output";

mkdirSync(outputDir, { recursive: true });

const target = join(outputDir, "entry.txt");
const temp = join(outputDir, `.entry.txt.tmp-${process.pid}`);

// Atomic write: write the temp file, then rename over the target,
// so a reader never sees a half-written entry.
writeFileSync(temp, ENTRY + "\n", "utf8");
renameSync(temp, target);
