// The Funniest Thing Your Washing Machine Would Say.
// Entry for make.fun bounty u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.
//
// The program writes exactly one line — the machine's own one-liner — to
// /output/entry.txt. The line is fixed text, written by hand in this session:
// no randomness, no clock, no network, no environment input, so every run
// writes the same bytes and the gate (1-280 UTF-8 characters) always passes.
//
// The joke, and why it is built this way:
//   - Voice: first person, and every image is drum-specific — pockets the
//     machine empties, secrets it rinses, the drum it keeps shut, the spin
//     cycle it runs. No fridge, kettle or doorbell could say it.
//   - Turn: the spin cycle is reframed — not work, but the machine laughing.
//     Revised once: the payoff now lands on the most drum-specific thing
//     the machine ever sees — your taste in underwear — instead of the
//     worn-out "life choices" closer, so the laugh hits on the last words.
//   - Attitude: smug and loyal at once, held from the first word to the last.
//   - Freshness: the confession angle (what the laundry tells the machine),
//     not the worn-out missing-sock gag.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one-liner, written by hand in this session.
const LINE =
  "I empty every pocket, rinse every secret, and keep my drum shut — the spin cycle is just me laughing at your taste in underwear.";

// Fail loudly here, instead of silently shipping a line the gate rejects:
// the sealed scorer needs UTF-8 text of 1 to 280 characters, not only
// whitespace. (This line is 128 characters.)
if (LINE.length < 1 || LINE.length > 280 || !LINE.trim()) {
  throw new Error(`entry line is ${LINE.length} chars; gate needs 1-280`);
}

// The harness runs the program in a sandbox where /output is mounted; accept
// an explicit directory from argv or OUTPUT_DIR so local runs work too.
const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
