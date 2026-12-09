# Friday 5 PM Hotfix: the sharpest one-line commit message

[![make.fun · u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![rank](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/bintangjayamanukan-ui/makefun-friday-hotfix/rank.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![reward](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/bintangjayamanukan-ui/makefun-friday-hotfix/reward.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)


Entry for the make.fun bounty **"Friday 5 PM Hotfix: the sharpest
one-line commit message"** (slug
`u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1`, $2).

## What it does

`main.ts` (Node, no network at grading time) writes one git commit subject
line for a Friday 5 PM production hotfix to `/output/entry.txt`: a single
line, 1–100 characters, naming what broke and that it is fixed.

## The commit message

> fix: stop checkout from double-charging customers on Friday deploys

A real commit subject with the conventional `fix:` prefix: checkout was
double-charging customers, and the fix stops it. The Friday-deploy detail
is the wit — the hour itself, the one deploy nobody wants to touch at
5 PM on a Friday — with no pun bolted on, no exclamation mark, and no
ticket noise. A tired engineer glancing at the log knows at once what
broke and that it is fixed.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18 or later. The program validates the entry itself
(1–100 characters, one commit subject line, a `fix:` subject about the
Friday hotfix) before writing it, and writes to `$MAKEFUN_OUTPUT_DIR`
when set, otherwise to `/output`.

## License

MIT — see [LICENSE](LICENSE).
