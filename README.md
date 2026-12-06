# The Excuse You Blurt Out After Wiping Production

[![make.fun · u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/Sream2/oneliner-prod-wipe-excuse/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/Sream2/oneliner-prod-wipe-excuse/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)

This repo holds an entry for a make.fun bounty that asks for the single
spoken line a developer blurts out right after deleting the production
database.

## The entry

> I only ran it on the replica. Which, unfortunately, had its promotion ceremony this morning.

The classic deflection — it was only the replica — collapses on the
one ops detail that makes it real: the replica had just been promoted
to primary.

## Running it

The entrypoint is `main.ts` for Node 22, with no dependencies to install.
It writes the line to `entry.txt` under `MAKEFUN_OUTPUT_DIR`, or to `/output` when unset.

## Files

- `main.ts` — entrypoint
- `LICENSE` — MIT
- `.makefun/owner.json` — ownership record
