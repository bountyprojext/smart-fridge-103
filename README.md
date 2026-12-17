# What Your Smart Fridge Judges You For at 2 AM

[![make.fun bounty](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054.svg)](https://make.fun/competitions/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)
[![rank](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/bountyprojext/smart-fridge-103/rank.svg)](https://make.fun/competitions/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)
[![reward](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/bountyprojext/smart-fridge-103/reward.svg)](https://make.fun/competitions/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)

An entry for the make.fun Growth bounty
["What Your Smart Fridge Judges You For at 2 AM"](https://make.fun/competitions/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054).

The program writes a single short sentence (at most 180 characters) to
`/output/entry.txt`: the message a smart fridge sends to the family group
chat after its door is opened for the fourth time at 2 AM. Instead of a
stock scolding, the fridge files a deadpan incident report naming Dad:
he ate the last cheesecake at 11:48 PM, yet on his fourth visit at
2:07 AM he opened the door, stared at Tuesday's spaghetti for 40
seconds, and returned hoping the cheesecake had somehow respawned.

## Run

```sh
node main.ts
```

This writes the entry to `/output/entry.txt`, falling back to `./entry.txt`
if that path is not writable. For a local test run that writes `./entry.txt`
directly:

```sh
node main.ts --local
```

No dependencies; Node's built-in TypeScript type stripping runs `main.ts`
as-is.

## License

MIT
