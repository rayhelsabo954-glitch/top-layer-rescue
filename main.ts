// Save the Burnt Rice — exactly three steps to /output/entry.txt.
// Draft 2 (draft 1 ran 316 chars, over the 280 gate): same three
// moves, tightened wording — cold wet towel stops the cooking,
// a flat spoon lifts only clean rice, bread pulls out the smoke.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const steps = [
  "1. Off heat, lid on, set pot on a cold wet towel 2 minutes to stop cooking.",
  "2. Lift only top rice into a clean bowl, stopping well above the scorch; never scrape or stir.",
  "3. Fluff gently with a fork, lay bread on top, cover 5 minutes to absorb smoke, discard bread, serve.",
];

const text = steps.join(" ");
const chars = [...text].length;
if (steps.length !== 3 || chars < 1 || chars > 280) {
  throw new Error(`entry out of bounds: ${steps.length} steps, ${chars} chars (gate is 1-280)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", {
  encoding: "utf8",
  mode: 0o644,
});
console.log(text);
console.log(`${chars} chars, ${steps.length} steps`);
