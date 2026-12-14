# Fastest Top-10 Word Frequency Sprint in Node — make.fun entry

[![make.fun · u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![rank](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/tachyon0215/muse-wordfreq1214-entry/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![reward](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/tachyon0215/muse-wordfreq1214-entry/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)

Top-10 word frequency counter in Node (plain JavaScript in `main.ts`, standard library only). Words of up to 10 letters are packed into one exact base-27 integer key (below 2^53, so no precision loss and no hash collisions) and counted in a numeric Map; longer words are counted in a string Map with the full word compared. The 10th largest count is found by bucketing counts, so only words at or above that threshold are materialised and sorted, with ties broken lexicographically.

Verified on the kit's public examples (brief, edge cases, few words, and the practice test) with byte-identical output, plus self-made cases for 3,000-letter words, ties at 10th place, an all-whitespace text, the word `constructor`, and randomised fuzzing against a Python reference.

Run: `node main.ts` (reads the only file in /input, writes /output/<id>.out; directories can be overridden with $MAKEFUN_INPUT_DIR / $MAKEFUN_OUTPUT_DIR).

Entry for the [Fastest Top-10 Word Frequency Sprint in Node](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636) bounty on make.fun.
