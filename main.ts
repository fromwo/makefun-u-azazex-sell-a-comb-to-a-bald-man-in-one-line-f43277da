import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One-line sales pitch generator for make.fun's
// "Sell a Comb to a Bald Man in One Line" bounty.
// Deterministic: every run writes the exact same line.

// Final entry (135 chars).
//
// Candidate round (5 drafts, judged against the brief: on-topic
// comb-to-bald-man pitch, price + reason, deadpan all the way,
// laugh in the last few words, fresh twist, no filler):
//  A2 beard twist (120 chars) — "Premium steel comb, only $4, for
//     the beard you do have — your head retired from hair years
//     ago, but your chin never did." Runner-up: fresh angle, but
//     selling a comb for a beard dissolves the absurdity instead
//     of playing it — the mismatch stops being funny.
//  B2 lifetime guarantee (135 chars, chosen) — the pitch leans
//     INTO the absurdity: the comb's durability is the selling
//     point precisely because there is no hair to wear it out.
//  C2 scalp massage (123 chars) — "no hair required" lands well,
//     but a comb-as-massager is a familiar dodge, less original.
//  F2 barber bills (103 chars) — clean punch ("nothing left up
//     there to cut") but too short and the joke is the standard
//     bald-man one-liner.
//  E2 last comb ever (117 chars) — "nothing left up there to
//     comb through" is the oldest version of this joke.
//
// Polish round 1: B2 started at 112 chars ("This $3 comb carries
// a lifetime guarantee, because with no hair left to wear it out,
// it will easily outlast you.") — under the 120-char target, and
// "easily" was padding.
// Polish round 2: added the deadpan sales opener "Buy it once,
// keep it forever:" (sets up the guarantee, earns its place) and
// dropped "easily"; the laugh now lands in the last three words,
// "it will outlast you."
const ENTRY =
  "Buy it once, keep it forever: this $3 comb carries a lifetime guarantee, because with no hair left to wear it out, it will outlast you.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = ENTRY;

// Length guard: entry must be 1-199 characters.
if (entry.length === 0 || entry.length > 199) {
  console.error(`entry must be 1-199 characters, got ${entry.length}`);
  process.exit(1);
}

// Single-line guard: no newline characters, not all whitespace.
if (entry.includes("\n") || entry.includes("\r") || entry.trim().length === 0) {
  console.error("entry must be a single non-blank line");
  process.exit(1);
}

// No leading/trailing whitespace: it wastes characters against the
// 199-char limit (the brief weighs economy of words) and can affect
// how the judge reads the line. The Gate only rejects all-whitespace
// entries, so this guard is stricter than the Gate on purpose.
if (entry !== entry.trim()) {
  console.error("entry must not have leading or trailing whitespace");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars to ${join(outputDir, "entry.txt")}`);
