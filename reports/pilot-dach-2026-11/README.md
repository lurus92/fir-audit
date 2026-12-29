# DACH pilot, October 2026: frozen dataset

The data behind [the DACH 2026 study](https://lrusso.it/fir/dach-2026/): 20 online shops, 10 questions, crawled on 22 October 2026.

- `summary.csv`: one row per shop.
- `<shop>.json`: every verdict, with its evidence URL and quote.
- `access-*.csv`: what robots.txt and the server said on 21, 22 and 24 October.
- `runs/`: the second full audit of Fust, 24 October.
- `*-luigi.csv`: the verdicts checked by hand.

The page text shown to the judge is left out, because it belongs to the shops. Each excerpt keeps its URL.

## Corrections, 29 December 2026

The files here stay as published in November. Four results in them are wrong:

| Shop | Published | Corrected |
| --- | --- | --- |
| Bergfreunde | Help not readable | Readable, 10 of 10 answered |
| Bächli Bergsport | Return cost answered | Not answered, FIR 20% |
| Mammut | Contact answered | Not answered |
| Mammut | Warranty answered | Not answered, FIR 20% |

Corrected totals: 11 of 20 shops readable, 101 of 110 questions answered, FIR 8.2%. The evidence is in [`../2026-12-23-rerun/`](../2026-12-23-rerun/).
