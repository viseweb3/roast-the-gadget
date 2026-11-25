// One-Line Roast: The Gadget You Use Every Day
// make.fun bounty u-daring-gecko-25-one-line-roast-the-gadget-you-use-3d6aa610
//
// The brief: a single original line of at most 200 characters that roasts a
// gadget or app the writer uses every day. The house judge compares entries
// two at a time on how funny the line is, how fresh the angle is, and how
// neatly it is worded.
//
// This line roasts the Wi-Fi router — a gadget every household uses daily,
// yet nobody ever thinks to roast. The concrete, specific gripe is the
// nightly 3 a.m. reboot, a real behaviour of home routers, striking
// mid-doomscroll; the twist turns it into the one thing in the house with
// a healthier sleep schedule than its owner. No gadget named in the bounty
// description's own examples (dying phone, rating-begging app,
// firmware-update kettle) is reused, and no entry already on the board
// roasts a router, so the angle is fresh.

import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "My Wi-Fi router reboots itself at 3 a.m. every night, mid-doomscroll — the only gadget in this house with a healthier sleep schedule than me.";

// The gate needs 1–200 characters of non-whitespace UTF-8 text on one line,
// so refuse to write anything that does not meet it instead of silently
// shipping a line the judge would never see.
if (
  ROAST.length < 1 ||
  ROAST.length > 200 ||
  ROAST.trim().length === 0 ||
  ROAST.includes("\n")
) {
  throw new Error(`roast fails the entry gate (${ROAST.length} chars): ${ROAST}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST + "\n", "utf8");
console.log(ROAST);
