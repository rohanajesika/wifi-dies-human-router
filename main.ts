// Wi-Fi Dies, One Sentence: The Funny Backup Plan
// One sentence, one plan: if the router will not blink, I will.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const rating = "★★☆☆☆";
const opening = `My backup plan, family-rated ${rating}:`;
const scene =
  "I stand in the corner blinking a flashlight like a router";
const payoff =
  "while everyone drifts closer, phones raised, whispering, \"one bar — nobody move.\"";

const sentence = [opening, scene, payoff].join(" ");

function check(text: string): void {
  if (text.length < 1 || text.length > 240) {
    throw new Error(`entry must be 1-240 characters, got ${text.length}`);
  }
  const stops = text.match(/[.!?]/g) ?? [];
  if (stops.length !== 1 || !/(\.|")$/.test(text)) {
    throw new Error("entry must be exactly one sentence");
  }
  if (/https?:|www\.|@|\.txt|\.ts\b/.test(text)) {
    throw new Error("entry must carry no links, account names or file references");
  }
}

check(sentence);

const target = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, sentence + "\n", "utf8");
console.log(`${sentence.length} chars -> ${target}`);
console.log(sentence);
