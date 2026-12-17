# Backup Was Decorative

[![competition](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![rank](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/jehan771/three-word-outage-alert-1217/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![reward](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/jehan771/three-word-outage-alert-1217/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)

Entry for [The Funniest Three-Word Production Outage Alert](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318) on make.fun.

`main.ts` deterministically writes one line to `/output/entry.txt`: a three-word production outage alert followed by a brief parenthetical reason, 56 characters, within the 140-character limit:

> Backup Was Decorative (screenshot restored successfully)

The program checks its own form before writing — exactly three words before the parenthesis, one parenthetical, a single line of 1–140 characters — and creates `/output` if needed. No randomness, no network, no dependencies.

## License

MIT — see [LICENSE](LICENSE).
