// Deadpan Forecasts for Cities That Do Not Exist — entry program for the
// make.fun bounty "Deadpan Forecasts for Cities That Do Not Exist"
// (u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c).
//
// The entry is one line of at most 160 characters: an absurd but believable
// weather forecast for an invented city, delivered deadpan. The judge
// weighs, in order: it must be a forecast for a city that does not exist,
// it must be funnier with a deadpan twist rather than random absurdity, it
// must be vivid with a concrete image, number or detail, it must read like
// a real broadcast line — plain, confident, straight-faced — and it must
// use its characters with no padding.
//
// The invented city, Greater Umbrellia, earns the forecast its first smile
// before the weather even starts. The absurdity is then rationed like a
// real bulletin: light rain this evening is plausible, "heavy denial by
// morning" is the deadpan twist slipped into the same register, and the
// high is given as the one measurement every listener recognises — whatever
// temperature makes your laundry decisions wrong.
//
// The program writes the line to entry.txt inside the output directory
// (argv[2], falling back to /output). The output directory is a mount point
// in the grading sandbox, so its contents are cleared, never the directory
// itself.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Expect light rain over Greater Umbrellia this evening, heavy denial " +
  "by morning, and a high of whatever temperature makes your laundry " +
  "decisions wrong.";

function clearContents(dir: string): void {
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function main(): void {
  // The gate counts characters, so refuse to emit anything over the cap.
  if (ENTRY.length > 160) {
    throw new Error(`entry is ${ENTRY.length} chars, over the 160 cap`);
  }
  const outDir = process.argv[2] ?? "/output";
  mkdirSync(outDir, { recursive: true });
  clearContents(outDir);
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote entry.txt (${ENTRY.length} chars) to ${outDir}`);
}

main();
