// The Excuse That Almost Works — make.fun program/v1 entry.
// Writes one line to entry.txt in the output directory: the excuse a
// gamer texts the boss to skip work on GTA 6 launch week.
// The line is at most 20 words and at most 140 characters, plain text,
// built around a boring, specific household detail a tired manager
// would almost believe.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry, leak under the bath, plumber can only come Thursday and I'm emptying a bucket under it every hour";

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  // Clear only the contents of the output dir, never the dir itself.
  for (const name of readdirSync(outputDir)) {
    rmSync(join(outputDir, name), { recursive: true, force: true });
  }
  writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
}

main();
