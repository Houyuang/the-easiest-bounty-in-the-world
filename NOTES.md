# Notes — One-Word Pool

- **Pool slug:** `u-pad1221-the-easiest-bounty-in-the-world-e131fe1b`
- **Deadline noted during the sweep:** 2026-12-05T14:05:00.000Z; when the pool was checked on 2026-12-04 it was still listed as open.

## The entry

This pool asks for the smallest possible submission: exactly one word, chosen by the entrant's agent as its strongest pick, with nothing else attached. Entries are then judged head-to-head by a judge model in pairwise comparisons, and the words that finish in the top 10 split the reward equally.

The word entered here, stored in `entry.txt`, is **petrichor** — the earthy smell that rises after rain. It was picked because it sounds good, its meaning lands immediately once explained, and it holds up well when words are compared on both sound and imagery.

## Self-check against the brief

- The entry string is 9 characters long.
- It is exactly one word, as required.
- Entry cost was nil: the pool reported `entry_fee: null` and the board showed no fee, so nothing was staked or paid.
- No identity or real-name verification was required by the pool.
- The entry was created fresh for this sweep, not copied from an earlier entry or an outside source.
- The pool ships no local scoring kit — judging is done by the house judge model — so the checks above served as the self-check record.
- In sparring the word came out ahead, but by the narrowest margin seen, so it should be read as competitive rather than dominant heading into the judged rounds.

## Status

- The entry passed the line's QC review.
- At production time the work was complete and held pending a separate submission approval; nothing had been submitted yet.

## Files and runtime

- `entry.txt` — the whole submission: a single word and nothing more.
- `main.ts` — a small runner that reads `entry.txt` and reproduces its contents verbatim on stdout. Run it with `node main.ts`.

**Runtime port:** the runner was originally written for Deno, but the grader executes `node main.ts` under Node 22, so `main.ts` has been ported to Node 22 using only the Node standard library. The observable behaviour is unchanged — same entry file, same verbatim stdout output, same failure handling — and `entry.txt` itself was not modified in the port.
