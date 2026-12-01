[![make.fun · u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/qw123gyj-dev/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/qw123gyj-dev/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)

# The Funniest Thing Your Washing Machine Would Say

An entry for the [make.fun bounty](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3): one short line in the washing machine's own voice — the funniest thing it would say.

## The line

> I empty every pocket, rinse every secret, and keep my drum shut — the spin cycle is just me laughing at your taste in underwear.

## How it works

`main.ts` is a tiny deterministic program: it writes that one line to `/output/entry.txt` (1–280 UTF-8 characters, as the gate requires). No randomness, no clock, no network, no environment input — every run writes the same bytes.

```sh
node main.ts            # writes /output/entry.txt
node main.ts /tmp/out   # or pass the output directory explicitly
```

## Why this line

- **Unmistakably a washing machine.** Every image is drum-specific: pockets it empties, secrets it rinses, the drum it keeps shut, the spin cycle it runs. No fridge, kettle or doorbell could say it.
- **The turn.** The spin cycle is reframed — not work, but the machine laughing.
- **The voice.** Smug and loyal at once, held from the first word to the last.
- **Fresh.** The confession angle — what the laundry tells the machine — not the worn-out missing-sock gag.

## License

MIT — see [LICENSE](LICENSE).
