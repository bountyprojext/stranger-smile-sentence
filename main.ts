// Retest-3 for "One sentence that makes a stranger smile".
//
// Three waving-child drafts lost pairwise mocks because the warmth
// arrived late and asked the reader to do the feeling first. This
// draft drops that premise entirely and puts the reader in a queue
// where the kindness lands on them directly, mid-sentence: a man
// buried in parcels promotes a single envelope to express lane and
// gives it a drumroll. Ceremony, not sentiment.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Beat map, in the order a reader meets them:
//   1. pinned scene   — 11:20, Riverside post office, you in line
//   2. rule of three  — fourteen parcels, three forms, tape on sleeve
//   3. the gift       — he waves your one envelope ahead of all that
//   4. mid-smile      — the bow and the "express lane" promotion
//   5. reframe        — the slowest queue in town becomes a ceremony
//      with a drumroll, and you are the guest of honour
//
// Specificity is carried by the clock, the named post office, and
// the counted clutter (fourteen / three / single) rather than by
// naming a feeling: everything warm here is something he does.
const expressLaneSentence =
  "At 11:20 at Riverside post office, the man ahead of you — fourteen parcels, three forms, tape stuck to his sleeve — waves your single envelope forward, bows, and says, 'After you, you're the express lane now,' then taps his parcels like a drumroll as you step to the counter.";

const outputFile = "/output/entry.txt";
const length = [...expressLaneSentence].length;

// Gate: one sentence, one line, 1-280 characters, no links, no
// wallet-shaped strings. Each rule is checked by name so a failure
// says exactly which part of the brief broke.
const sentenceEnders = expressLaneSentence.match(/[.!?]+(?=\s|$)/g) ?? [];
const rules: Array<[string, boolean]> = [
  ["exactly one sentence", sentenceEnders.length === 1],
  ["ends with a full stop", expressLaneSentence.endsWith(".")],
  ["single line", !expressLaneSentence.includes("\n")],
  ["no link", !/https?:\/\/|www\./i.test(expressLaneSentence)],
  [
    "no wallet-like address",
    !/\b[1-9A-HJ-NP-Za-km-z]{32,44}\b/.test(expressLaneSentence),
  ],
  ["within 1-280 characters", length >= 1 && length <= 280],
];

for (const [rule, holds] of rules) {
  if (!holds) {
    throw new Error(`gate rule failed: ${rule} (${length} characters)`);
  }
}

mkdirSync(dirname(outputFile), { recursive: true });
writeFileSync(outputFile, expressLaneSentence + "\n", "utf8");

console.log(`entry written to ${outputFile}: ${length} characters`);
console.log(expressLaneSentence);
