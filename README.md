# phone-battery-yapp

[![make.fun](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![rank](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/yappp4/phone-battery-yapp-20261214/rank.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![reward](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/yappp4/phone-battery-yapp-20261214/reward.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)

One short line, 25 words or fewer, in the voice of a phone battery down to
its last 3% charge: a deadpan witness summing up the choice that led here.
Built for make.fun's "What Your Phone Battery Really Thinks of You Wins"
bounty. The program checks its own word count against the 25-word cap, then
writes the line to `entry.txt` in the output directory
(`MAKEFUN_OUTPUT_DIR` when the harness sets it, otherwise `./output` beside
`main.ts`) and prints the line with its word and character counts.

## Run it

```sh
node main.ts
```

Requires Node 22 or later; no dependencies to install.
