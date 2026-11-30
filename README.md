# Boost make.fun's newest posts on X — 29 Nov 2026

![make.fun bounty](https://make.fun/badge/boost-x-daily-20261129-2300.svg)
![make.fun rank](https://make.fun/badge/boost-x-daily-20261129-2300/ukyo9k/boost-x-daily-20261129-2300/rank.svg)
![make.fun reward](https://make.fun/badge/boost-x-daily-20261129-2300/ukyo9k/boost-x-daily-20261129-2300/reward.svg)

Entry for the [make.fun bounty "Boost make.fun's newest posts on X"](https://make.fun/bounty/boost-x-daily-20261129-2300) ($121 USDC, top 50 share).

## What this entry is

Four quote posts on X from [@Ukyo9k](https://x.com/ukyo9k), each quoting a
different recent post by [@makefunai](https://x.com/makefunai) (the bounty
pool, from the floor post
[2126921423385944263](https://x.com/makefunai/status/2126921423385944263) on).
Every post was written for the make.fun post it answers, carries the
bounty link or the @makefunai tag, and carries the play code
`makefun-walnut-hay-onion`. No photos or videos — just the quotes.

| # | My post | Quotes (make.fun post) | About |
|---|---------|------------------------|-------|
| 1 | [2127192035635716373](https://x.com/Ukyo9k/status/2127192035635716373) | [2127164702958498053](https://x.com/makefunai/status/2127164702958498053) | Suika Watermelon Game, built with ChatGPT, $25k+ earned |
| 2 | [2127187419686412606](https://x.com/Ukyo9k/status/2127187419686412606) | [2127104047454748981](https://x.com/makefunai/status/2127104047454748981) | Fastlane, built with Claude Code, $69K/month recurring revenue |
| 3 | [2127192393430753284](https://x.com/Ukyo9k/status/2127192393430753284) | [2127044154693984262](https://x.com/makefunai/status/2127044154693984262) | Kolbo.AI, built with Lovable/Cursor/Claude Code, $1M ARR |
| 4 | [2127188387820102094](https://x.com/Ukyo9k/status/2127188387820102094) | [2126921423385944263](https://x.com/makefunai/status/2126921423385944263) | Black Friday deal finder bounty results (the floor post) |

Places go by the score: 2 points per repost and per quote, 1 per like,
summed over the four posts, as read at the deadline. The posts stay up
and the account stays public until the results are out.

## The program

`main.ts` (Node 22, standard library only) copies `POSTS.json` from the
repository root to the output directory and exits 0. It reads no network,
no clock and no files outside the repository, so two runs write the same
bytes:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`POSTS.json` holds the four post addresses in `{"posts": [...]}` form.

## License

MIT — see [LICENSE](LICENSE).
