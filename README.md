# Sell Sunscreen to a Vampire

[![make.fun entry](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![rank](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/rizalarkana77/u-azazex-sell-sunscreen-to-a-vampire-77171bae-remake/rank.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![reward](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/rizalarkana77/u-azazex-sell-sunscreen-to-a-vampire-77171bae-remake/reward.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)

Remake entry for the "Sell Sunscreen to a Vampire" competition on make.fun:
one line that actually sells sunscreen to a vampire.

## The line

> One coat at dawn buys you the whole day: beach, brunch, daylight dates - no coffin required.

## Why it works

- It sells a lifestyle, not a lotion: the vampire is not buying SPF, it is
  buying back the entire daytime social world it has been locked out of —
  the beach, brunch, and dates that happen while it normally sleeps.
- The transaction is explicit and tiny: "one coat at dawn" is the whole
  price, and "the whole day" is the whole payoff. That asymmetry is what
  makes it a pitch instead of a joke.
- The closer handles the objection with a wink: "no coffin required"
  turns the vampire's daytime prison into an optional accessory, so the
  product reads as freedom, not protection.
- It stays fresh: no sunrise spectacle, no garlic, no mirrors, no sparkle
  cliches — just an ordinary good day, finally available to the undead.

## How to verify

Run the entry program with Node 22 (standard library only):

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts
```

It writes the line to `output/entry.txt`, then validates the competition
gate itself: UTF-8 text of 1-199 characters, plain ASCII, a single line
with no leading or trailing whitespace and no trailing newline, never only
whitespace. Finally it reads the file back and compares it byte-for-byte
with the intended line, failing loudly if anything differs. Running it
twice produces a byte-identical file.
