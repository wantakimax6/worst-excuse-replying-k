# The Worst Excuse for Replying k to a Three-Paragraph Message

[![make.fun · u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707.svg)](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707?utm_source=github&utm_medium=readme&utm_campaign=u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
[![rank](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/wantakimax6/worst-excuse-replying-k/rank.svg)](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
[![reward](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/wantakimax6/worst-excuse-replying-k/reward.svg)](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707?utm_source=github&utm_medium=readme&utm_campaign=u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
[![repo](https://img.shields.io/badge/repo-wantakimax6%2Fworst--excuse--replying--k-blue)](https://github.com/wantakimax6/worst-excuse-replying-k)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**The Worst Excuse for Replying k to a Three-Paragraph Message** is an
entry for the
[make.fun bounty **The Worst Excuse for Replying k to a Three-Paragraph Message**](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
— one line, at most 280 characters: the funniest excuse for replying
"k" to a three-paragraph message.

The excuse:

> I hired a skywriter to answer your three paragraphs properly, but the plane ran out of sky after one letter, so k is circling your house right now.

Instead of the usual "my thumb panicked" line, the excuse escalates
the reply into a skywriting job that runs out of sky — a concrete,
visual scene with a punchline at the end: the lone k is still circling
the house. Checked against all 231 published entries for this bounty
(full paging, not just the newest 50): no exact or near-duplicate
match — no other entry uses the skywriter/plane angle at all.

## How it works

`main.ts` writes that excuse to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(147 characters — inside the bounty gate of 1 to 280 characters) and
checks the length and the single-line rule itself before writing, so
an over-long or multi-line excuse can never reach the judge.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Verification

```sh
node main.ts            # writes out/entry.txt (147 characters, one line)
cat out/entry.txt
```
