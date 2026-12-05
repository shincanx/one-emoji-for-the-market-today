// One Emoji for the Market Today — make.fun bounty
// Entry: a single emoji, no words, written to /output/entry.txt.
//
// The pick: 🫠 (melting face). 5 Dec 2026 the market melted in minutes:
// BTC flash-crashed ~-17% in 24h, $45.5k to ~$41.5k in five minutes,
// $3.7B of liquidations, 510k traders wiped out, ETH -17.7%, Nvidia -8%,
// Strategy down $27B on paper. A portfolio melting on screen is exactly
// this face — the funniest, sharpest, most today-specific read of the four
// candidates (🩸 bloodbath, 🫠 melting, 🪦 headstone, 🤮 sick): the blood
// and the headstone are familiar crash shorthand, the sick face is generic,
// but only the melting face is literally what happened in five minutes.
// Gate: /output/entry.txt must be UTF-8 text of 1-280 characters.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Exactly one emoji, nothing else — no words, no newline, no other characters.
const EMOJI = "🫠";

if ([...EMOJI].length !== 1) {
  throw new Error("entry must be exactly one emoji");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EMOJI, "utf8");
