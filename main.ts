// BTC Tomorrow: Sharpest Price Call Wins
// Entry for make.fun competition u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94
// Deterministic: prints tomorrow's BTC call and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). No network, no randomness, no dependencies.
//
// Freshness anchor: drand round 34643414 (fetched 2026-12-08, before the
// first write of this file; randomness
// 3046040bf0263c3ee4b2da22a4f41057c3abd61c5de3d7db3894c13b15081ca5).
// The anchor is recorded only as a timestamp-style anchor; it does not
// influence the call in any way.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC closes tomorrow near $48,300, in a $47,200–$48,800 range: " +
  "the weekend washout to ~$41,000 was bought back and ETF inflows are " +
  "returning, so the reclaim of $47,000 grinds higher into the Fed decision. " +
  "Wrong if BTC closes below $46,000 — that reopens the weekend crash.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Brief limits: 1–2 sentences, 1–300 chars. Fail loudly rather than
// silently emitting an out-of-spec call.
const sentenceCount = ENTRY.split(".").filter((s) => s.trim().length > 0).length;
if (sentenceCount < 1 || sentenceCount > 2) {
  throw new Error(`entry must be 1-2 sentences, got ${sentenceCount}`);
}
if (ENTRY.length < 1 || ENTRY.length > 300) {
  throw new Error(`entry must be 1-300 chars, got ${ENTRY.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(ENTRY);
