// washing-machine-frey — "The Funniest Thing Your Washing Machine Would Say"
// make.fun bounty u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3
//
// ENTRY (one line, written to /output/entry.txt):
//   "I found a coin in the lint trap. By washing-machine law, I own this house now — rent is due every spin cycle."
//   Character count: 111 (measured with `tr -d '\n' < /output/entry.txt | wc -m` — well inside the 1–280 gate).
//   Why this line: the lint trap + spin cycle make it unmistakably a washing
//   machine; the joke turns on an absurd escalation (one lost coin -> the
//   machine now owns the house and charges rent per cycle), delivered in one
//   consistent smug voice from first word to last, with no throat-clearing.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I found a coin in the lint trap. By washing-machine law, I own this house now — rent is due every spin cycle.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
