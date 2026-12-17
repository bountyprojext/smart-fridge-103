// A fridge that has seen enough at 2 AM finally files its report
// with the family group chat, one sentence and no further comment.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const NOTE_FOR_THE_FAMILY =
  "Dad ate the last cheesecake at 11:48 PM, so on his fourth visit at 2:07 AM he opened me, stared at Tuesday's spaghetti for 40 seconds, and returned hoping it had respawned.";

const CAP = 180;

function pickTarget(argv: string[]): string {
  if (argv.includes("--local")) {
    return resolve(process.cwd(), "entry.txt");
  }
  return "/output/entry.txt";
}

function deliver(note: string, target: string): string {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, note + "\n", "utf8");
    return target;
  } catch {
    const fallback = resolve(process.cwd(), "entry.txt");
    writeFileSync(fallback, note + "\n", "utf8");
    return fallback;
  }
}

if (NOTE_FOR_THE_FAMILY.length > CAP) {
  throw new Error(
    `entry is ${NOTE_FOR_THE_FAMILY.length} characters, over the ${CAP} cap`,
  );
}

const writtenTo = deliver(NOTE_FOR_THE_FAMILY, pickTarget(process.argv.slice(2)));
console.log(`wrote ${NOTE_FOR_THE_FAMILY.length} characters to ${writtenTo}`);
