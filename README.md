# The Excuse You Blurt Out After Wiping Production

[![Reward](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/candaraz/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/reward.svg)](https://make.fun/c/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![Competition](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae.svg)](https://make.fun/c/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)

One line, 140 characters or fewer: the excuse a developer blurts out the
instant the production database is gone.

> The backup exists. It's just on the same server. The server I also deleted.

The entry program (`main.ts`) writes that line to
`$MAKEFUN_OUTPUT_DIR/entry.txt`.

## Running it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Requires Node 22.18 or later (the grader runs Node 22.23.4).
