# Re-run of the DACH pilot, 23 December 2026

- Same 20 shops, 10 questions, model (gpt-4o-mini), page budget (40) and agent name (GitHub link) as 22 October 2026.
- Crawler fixed first: service terms must start a path segment; product pages never count as help pages; other language versions of a page wait behind new pages. Tests: `test/crawl-priority.test.js`.
- Run from an Italian IP address (October: Swiss), on one day.
- `summary.csv`: October vs re-run, per shop. `rerun_failed` is the judge's count, not checked by a person.
- `shops/`: report per shop, without the page text shown to the judge.
- `agent-name-test.txt`: two honest agent names, 8 shops, 3 rounds. 000 = connection dropped.
- `to-review-luigi.csv`: 14 verdicts checked by hand, finished 29 December: 11 pass, 3 fail (Bächli return cost, Mammut contact and warranty).

Don't compare content answers question by question with October: the fixed crawler reads a different set of 40 pages.
