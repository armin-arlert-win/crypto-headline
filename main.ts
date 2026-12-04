// The Headline From Crypto's Last Day
// make.fun bounty: u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c
//
// One line, written fresh. The field (802 entries) is saturated with the
// obituary angle — "Crypto Dies at 17" and its variants appear 150+ times —
// while the tulip angle is untouched (zero "tulip" in the whole field).
// Tulip mania is the original bubble, so the original bubble sending its
// condolences to the new one is the sharpest historical jab available,
// and it reads exactly like a real newspaper headline.

import { mkdirSync, writeFileSync } from "node:fs";

const HEADLINE = "Crypto's Last Day: Tulips Send Their Condolences";

// The gate requires 1–200 UTF-8 characters, one line, not only whitespace.
// Fail loudly instead of writing an invalid entry.
if (
  HEADLINE.length < 1 ||
  HEADLINE.length > 200 ||
  HEADLINE.includes("\n") ||
  HEADLINE.trim().length === 0
) {
  throw new Error("headline fails the gate: must be 1-200 chars, one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", HEADLINE, "utf8");
