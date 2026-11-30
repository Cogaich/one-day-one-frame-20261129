# The World in One Day — Sunday 29 November 2026

[![make.fun](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&ref=d9dj2dyr)
[![rank](https://make.fun/badge/news-image-20261129/Cogaich/one-day-one-frame-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&ref=d9dj2dyr)
[![reward](https://make.fun/badge/news-image-20261129/Cogaich/one-day-one-frame-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&ref=d9dj2dyr)

A one-page newspaper front page summing up the world's news of Sunday 29 November 2026 — "The World in One Day". 46 verified stories (13 main + 33 also-on) in a 7-zone Swiss-editorial grid: metadata bar, masthead, UTC timeline, hero (Spain election + seat chart + world map with 13 numbered pins), a 4&times;3 grid of illustrated story cards, a rapid-fire digest, and a date-check footer.

Entry for the [make.fun bounty "Sum up 29 November's world news in one image"](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&ref=d9dj2dyr) (referral: d9dj2dyr).

## How it works

`main.ts` (Node 22) copies the pre-rendered `entry.png` (1024&times;1024, &le;1 MiB) byte-identically to `/output/entry.png`, then verifies the copy and validates the PNG magic number. No network, fully deterministic — every run writes the same bytes.

## Sources

Reuters, AP, AFP, Al Jazeera, Xinhua, NASA, El Pa&iacute;s, swissinfo, CNE, Davis Cup/ITF. Map data: Natural Earth (public domain).
