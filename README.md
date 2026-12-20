# The Funniest One-Line Excuse for Forgetting a Birthday

[![make.fun · u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b)
[![rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/Richat1801/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b-entry/rank.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b)
[![reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/Richat1801/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b-entry/reward.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b)

Entry for the make.fun bounty **The Funniest One-Line Excuse for Forgetting a Birthday**
(`u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b`, $2, top 10 paid).

## Winning line

> I rehearsed your happy birthday in the shower, nailed it, and my brain ticked the whole job off — I went to bed feeling like a great friend.

## How it works

`main.ts` (Node 22, standard library only, no network, deterministic) holds a bank of
14 original candidate excuses, each built on a different small humiliation — rehearsing
in the shower, remembering in March, hiding a card too well, whispering to the ceiling
at 3 a.m. Every candidate is scored against the judge's published criteria, in order:

1. **On-subject gate** — off-subject lines are eliminated outright.
2. **Laugh** (weight 100) — twist and punchline strength.
3. **Human** (weight 40) — sounds like a real person confessing, not a greeting card.
4. **Freshness** (weight 25) — originality, with a heavy penalty for stock tropes
   (Facebook reminders, calendar apps, "365 days to prepare").
5. **Brevity** — a gentle nudge only past 150 characters; length alone never wins.

The winner is validated (exactly one line, 1–200 characters, non-empty) and written to
`entry.txt`. The top three scores are printed so the choice is auditable.

## Run

```sh
node main.ts                      # writes /output/entry.txt
OUTPUT_DIR=/tmp/out node main.ts  # writes /tmp/out/entry.txt
```

Two runs produce byte-identical output.
