// The Funniest One-Line Excuse for Forgetting a Birthday
// Deterministic, stdlib-only: score a bank of original candidates against
// the judge criteria in order and write the winner to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  text: string;
  laugh: number; // twist / punchline strength, 0..10
  human: number; // sounds like a real person confessing, 0..10
  fresh: number; // originality vs familiar excuse tropes, 0..10
};

// Twelve-plus original lines, each built on a different small humiliation:
// rehearsing, hiding, whispering, filing, protecting, over-preparing.
const CANDIDATES: Candidate[] = [
  { text: "I rehearsed your happy birthday in the shower, nailed it, and my brain ticked the whole job off — I went to bed feeling like a great friend.", laugh: 10, human: 10, fresh: 9 },
  { text: "I remembered in March, panicked that early would look suspicious, and waited for a natural moment that never showed up.", laugh: 9, human: 8, fresh: 10 },
  { text: "I bought your card in February and hid it so well that even I am now part of the surprise.", laugh: 8, human: 8, fresh: 8 },
  { text: "I remembered at 3 a.m., whispered happy birthday to my ceiling so I wouldn't wake anyone, and genuinely believed that counted.", laugh: 9, human: 9, fresh: 8 },
  { text: "My brain filed your birthday under 'important, do not touch' and then respectfully never opened the folder.", laugh: 7, human: 7, fresh: 8 },
  { text: "I thought we were doing that thing where nobody ages if nobody mentions it, so technically I was protecting you.", laugh: 8, human: 8, fresh: 7 },
  { text: "I didn't forget, I just celebrated so quietly in my head that even I missed the party.", laugh: 7, human: 7, fresh: 6 },
  { text: "Your birthday was in my heart all day, unfortunately my heart has no notification sound.", laugh: 6, human: 7, fresh: 6 },
  { text: "I was waiting for the exact minute you were born, then realised I don't even know what year that was.", laugh: 8, human: 8, fresh: 7 },
  { text: "I remembered your birthday, forgot whose it was, and wished three strangers well just in case.", laugh: 9, human: 7, fresh: 8 },
  { text: "I planned a surprise so secret I excluded myself from both the guest list and the planning meeting.", laugh: 8, human: 6, fresh: 8 },
  { text: "My memory went out to buy candles and came back with snacks, a plant, and no explanation.", laugh: 8, human: 7, fresh: 9 },
  { text: "I kept thinking 'today feels important' and spent the whole day respecting that mystery instead of solving it.", laugh: 8, human: 9, fresh: 8 },
  { text: "I put your gift somewhere safe, which is where all my good intentions go to start new lives without me.", laugh: 7, human: 8, fresh: 7 },
];

// Stock tropes the brief warns against: heavy penalty, they read as filler.
const STOCK = ["facebook", "calendar app", "reminder app", "365 days", "notification reminded", "phone died"];

function onSubject(text: string): boolean {
  const t = text.toLowerCase();
  return t.includes("birthday") || t.includes("card") || t.includes("gift") || t.includes("candles") || t.includes("ages");
}

function score(c: Candidate): number {
  if (!onSubject(c.text)) return -1000;
  const lower = c.text.toLowerCase();
  // Judge order: laugh first, then human, then original. Human is weighted
  // close to fresh so a clever-but-cold line cannot beat a confessional one.
  let s = c.laugh * 100 + c.human * 40 + c.fresh * 25;
  for (const trope of STOCK) if (lower.includes(trope)) s -= 250;
  // Brevity: gentle nudge only past 150 chars, length alone should not win.
  s -= Math.max(0, c.text.length - 150) * 0.2;
  return s;
}

function validate(line: string): void {
  if (line.includes("\n") || line.includes("\r")) throw new Error("entry must be one line");
  if (line.trim().length === 0) throw new Error("entry must not be empty");
  if (line.length < 1 || line.length > 200) throw new Error(`entry length ${line.length} outside 1..200`);
}

const ranked = [...CANDIDATES].sort((a, b) => score(b) - score(a) || a.text.localeCompare(b.text));
const winner = ranked[0].text;
validate(winner);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), winner + "\n", "utf8");
for (const c of ranked.slice(0, 3)) {
  console.log(`  ${score(c).toFixed(1)}  laugh=${c.laugh} human=${c.human} fresh=${c.fresh}  ${c.text}`);
}
console.log(`winner (${winner.length} chars, score ${score(ranked[0]).toFixed(1)}): ${winner}`);
