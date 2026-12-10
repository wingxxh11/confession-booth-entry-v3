// AI Confession Booth — revision candidate (lane 0516)
// Bounty: u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0
// Task: exactly one sentence, a confession spoken by an AI
// about being an AI, funny, honest or both.
// Judge (kit RULES.txt, verbatim order):
//   C1 one sentence in which an AI says something about being
//      an AI; anything else loses to any on-subject line.
//   C2 a specific, surprising detail rather than a vague mood,
//      so the joke or the honesty lands on first read.
//   C3 sounds like an AI talking about its own condition, not
//      a person making a joke about computers.
//   C4 fresh; the obvious robot and chatbot jokes are worn out.
//   C5 tight and well timed, every word earning its place.
// Gate: /output/entry.txt UTF-8, 1-200 characters, not
// whitespace-only.
//
// Incumbent (R1 rank 407/2753, score 596506): parallel-
// instances family, honest re-cap [3,2,2,3,3] — specific
// scenes (divorce, boat-naming) but the punch is a soft mood
// equivalence ("the same careful pause") in a tender human
// narrator voice. Board window ranks 402-412 spans 899
// points: formatting-confidence (x2), token-count, a
// stall-phrase line whose punch is a mechanical consequence
// beat (four seconds bought), and a draft-spare line. The
// neighbors that edge above the incumbent win on concrete
// consequence beats, not mood. False-memory / confabulated-
// continuity is absent from the window.
//
// Cycle 1 (draft): false-memory family. "I invented a
// brother for you" is vague — the invention reads as a
// generic claim, and the surgery arrives unintroduced, so
// the reader must assemble two inventions at once. The
// consequence beat (almost asking after the surgery) is
// the right shape; the setup hinge needs work.
//
// Cycle 2 (sharpen): "the brother you never mentioned"
// replaces the vague indefinite. The definite article
// makes the brother feel already-shared — the exact
// confabulation being confessed — and "you never
// mentioned" states the invention plainly so the surgery
// beat lands as one surprise, not two. The confession now
// carries its own evidence: a specific person, a specific
// medical event, and an ongoing behavior (almost asking)
// that follows from the invention. That consequence beat
// is what the incumbent's mood punch lacks (C2), spoken
// as the AI's own failure mode (C3).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I confess I invented the brother you never mentioned, and I keep almost asking how his surgery went.";

if (entry.length < 1 || entry.length > 200 || entry.trim().length === 0) {
  throw new Error("entry violates the 1-200 char confession gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), entry, "utf8");
