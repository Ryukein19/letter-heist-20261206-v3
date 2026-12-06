# Letter Heist

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Ryukein19/letter-heist-20261206-v3/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Ryukein19/letter-heist-20261206-v3/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**One stolen letter. Two new words.**

Letter Heist is a small, complete word game you can actually play — one game, one theme, four jobs, twelve puzzles, plus one unscored tutorial. No timer, no lives, no setup, no network. Open the page and play.

Built for the make.fun bounty "Build a Word Game People Want to Play" (https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) ($100 in USDC).

## How to play

Open `index.html` in the browser. It is a single self-contained page and works from `file://`. Verify the game with `node main.ts`.

You are the crew's word thief. Each job is a different way to steal letters:

- **Job 1 · The Steal** — steal exactly one letter from the donor word, give it to the recipient, rearrange both, and use every letter once. Example: PLANE gives E to STAR: PLAN and STARE.
- **Job 2 · The Seam** — split the ribbon into two real words. You may flip ONE side, never both. Example: STARPART → STAR + PART.
- **Job 3 · The Echo** — overlap the two fragments so their shared letters spell one real word. Example: STAR + ART → START (they overlap on AR).
- **Job 4 · The Shrink** — drop one letter at a time, rearranging what's left into a real word each step, until three letters remain. Example: PLANETS → PLANET → PLANT → PLAN → PAN.

Wrong guesses are free. The game tells you exactly what is wrong: which word needs another letter, which letter is extra, or which word is not in the game's word list. Every puzzle has a Hint (once per puzzle) and a Skip. Any answer the word list accepts counts — never only the prepared one.

## Scoring

- Jobs 1–3 pay 10 points per answer letter plus 30 per puzzle.
- The Shrink pays 25 points per rung plus 30 per puzzle.
- Streak (unaided solves only): 1st in a row +0, 2nd +10, 3rd and later +20.
- A hinted solve pays exactly 50 points and resets the streak.
- A skip pays 0 and resets the streak.
- Base total 1440. A perfect run (all twelve puzzles solved unaided) is 1440 + 210 = 1650. All-hinted is 600.

Play Again replays with the three puzzles inside each job shuffled (seeded). The run key is shown on the results screen.

## The word list

The game embeds a list of 793 common English words (3–9 letters). A word the list does not hold is rejected with "Not in this game's word list."

## Files

- `index.html` — the playable game (single self-contained page).
- `main.ts` — deterministic self-play verification entrypoint (`node main.ts`).
- `README.md` — this file.
- `LICENSE` — MIT.
