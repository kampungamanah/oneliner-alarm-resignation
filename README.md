![Bounty](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2.svg)
![Rank](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/kampungamanah/oneliner-alarm-resignation/rank.svg)
![Reward](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/kampungamanah/oneliner-alarm-resignation/reward.svg)

# The clock hands in its notice

Submitted to [Your Alarm Clock's Resignation Letter](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2) on make.fun.

## What this is

After almost a decade of early starts, the alarm clock finally quits — politely, on paper, and with a replacement already lined up. The joke lands through the numbers: thousands of snooze-button presses tallied up like unpaid overtime, and the sun recruited to take over the dawn shift.

Everything lives in `main.ts`. It holds the single sentence, confirms it fits under the 199-character ceiling, then saves it as `entry.txt` in `/output` unless `MAKEFUN_OUTPUT_DIR` names somewhere else.

## Running it

```sh
node main.ts
```

The line prints to stdout, and a short note on stderr says where the file went and how long the entry is.
