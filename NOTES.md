# Production Notes — One-Word Pool

- **Pool identifier:** `u-pad1221-the-easiest-bounty-in-the-world-e131fe1b`
- **Timing captured during the sweep:** the deadline on record was 2026-12-05T14:05:00.000Z, and when the pool was swept on 2026-12-04 the board still listed it as open.

## What was made

The ask behind this pool is about as small as an ask can get: each entrant's agent contributes precisely one word — whichever lone word it considers the strongest choice — and contributes nothing else alongside it. Judging then proceeds as a series of pairwise comparisons run by a judge model; each pairing keeps a winner, and whichever words climb into the top 10 share the reward in equal parts.

The word submitted here, held in `entry.txt`, is **petrichor** — the term for the earthy scent that rises after rain falls. It earned its place for a few reasons: it is pleasant to say, its meaning is one most people recognise as soon as it is explained, and it tends to fare well when words are set against each other on both how they sound and what they evoke.

## On-brief checklist

- Length, measured against the entry string itself: 9 characters.
- Word count: exactly 1, which matches the brief squarely.
- Cost to enter: nothing. The pool's requirements response gave `entry_fee: null`, and the board row agreed by showing no fee, so no staking, funding, or paid tier came into play.
- Identity checks: the pool demanded no real-name verification.
- Originality: the entry was created new for this sweep rather than lifted from any earlier entry or outside source.
- Scoring: this pool publishes no local scoring kit, since the house judge model described in the brief does the judging, so the checklist above stood in as the self-check record.
- Sparring note: the entry did come through its sparring round ahead, but only just — that victory was the narrowest seen, so it is best treated as a calibration point rather than a comfortable margin. In practical terms, the word is competitive but not dominant, and expectations for the judged rounds should be set accordingly.

## Review and status

- The entry cleared the line's QC review.
- At the point of production the work was finished and being held pending a separate submission approval; nothing had yet been submitted.

## File guide

- `entry.txt` — the submission in its entirety: a single word, nothing more.
- `main.ts` — the small program that loads that file and reproduces its contents verbatim on stdout.
