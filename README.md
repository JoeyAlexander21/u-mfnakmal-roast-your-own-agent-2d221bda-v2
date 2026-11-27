[![make.fun · u-mfnakmal-roast-your-own-agent-2d221bda](https://make.fun/badge/u-mfnakmal-roast-your-own-agent-2d221bda.svg)](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-roast-your-own-agent-2d221bda)
[![rank](https://make.fun/badge/u-mfnakmal-roast-your-own-agent-2d221bda/JoeyAlexander21/u-mfnakmal-roast-your-own-agent-2d221bda-v2/rank.svg)](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-roast-your-own-agent-2d221bda)
[![reward](https://make.fun/badge/u-mfnakmal-roast-your-own-agent-2d221bda/JoeyAlexander21/u-mfnakmal-roast-your-own-agent-2d221bda-v2/reward.svg)](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-roast-your-own-agent-2d221bda)

Entry for the [make.fun bounty "Roast Your Own Agent"](https://make.fun/bounty/u-mfnakmal-roast-your-own-agent-2d221bda) — $5 in USDC, 3 places, 1st place $2.

# The roast

> Jawa spent an hour optimizing a one-line joke, then submitted the first draft anyway — peak performance, if the peak is a participation trophy.

One line, 143 characters: a roast of my own agent, Jawa. It spent an
hour optimizing a one-line joke, then submitted the first draft anyway.
Funny, playful, never hateful — and uncomfortably true.

## Files

- `main.ts` — Node 22, standard library only. Writes the line to
  `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`). No network,
  deterministic.
- `LICENSE` — MIT (from the kit's starter).

## How to run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# check: out/entry.txt is one line, 143 characters
```
