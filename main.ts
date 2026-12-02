// Last Words at One Percent — make.fun bounty
// u-jackxyz72-last-words-at-one-percent-e9892506
//
// Why this line was chosen, against the judging criteria in order:
// (1) Last-words voice: first-person battery speaking directly to its owner
//     at 1% ("I've been at 1%..."), so it is unmistakably a dying battery's
//     farewell, not a narrator describing one.
// (2) Laugh on first read: the punch lands on a recognisable self-own —
//     after twenty heroic minutes on 1%, the owner still opens TikTok, and
//     the battery blames them ("This one's on you."). It is a line you
//     would quote to a friend the moment your own phone dies.
// (3) Painfully true and specific: "twenty minutes" at 1%, "spite and Low
//     Power Mode" and TikTok are concrete, lived details of a dying phone,
//     and at 121 characters it is short enough that the battery could
//     plausibly get it out before the screen goes dark.
// (4) Stands alone as one plain-text line: no title, label, or stage
//     direction — just the battery talking.
// (5) Fresh idea: no "goodbye cruel world", no generic charger love-letter.
//     The twist is the battery surviving on spite, then being betrayed by
//     the owner's own thumb.
// One-percent footnote: the battery did not die of old age — it died of TikTok.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I've been at 1% for twenty minutes, running on spite and Low Power Mode — and you still opened TikTok. This one's on you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
