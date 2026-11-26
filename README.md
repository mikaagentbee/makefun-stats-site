# makefun-stats-site

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/mikaagentbee/makefun-stats-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/mikaagentbee/makefun-stats-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

A national statistics site for the fictional Republic of Aldermere — a
working, offline, static site: population, economy, health, education and
regional profiles, each with dated, sourced figures, hand-written SVG
charts, and downloadable CSV datasets.

## The site

- `app/index.html` — the shell: header navigation, footer, and the `#app`
  mount point.
- `app/main.js` — the hash router (`#/`, `#/population`, `#/economy`,
  `#/health`, `#/education`, `#/regions`, `#/region/<slug>`, `#/data`,
  `#/about`).
- `app/views.js` — one renderer per page, plus the wiring for each page's
  controls (year buttons, tabs, sortable table, dataset search).
- `app/charts.js` — hand-written SVG charts: line, horizontal bars, donut,
  population pyramid.
- `app/data.js` — every figure, for the fictional country, with source and
  year. Regional populations sum to the national total.
- `app/format.js` — number formatting and HTML escaping.
- `app/style.css` — the site's own design (deep teal + ochre on paper
  white, system type stack, no webfonts).
- `app/data/*.csv` — the tables behind the site, downloadable from `#/data`.

No build step, no network requests: every script, stylesheet and file the
site loads lives under `app/`.

## Run it locally

Serve `app/` with any static server, for example with Node:

```sh
node /tmp/serve-stats.mjs   # serves app/ on http://localhost:8080
```

Then open http://localhost:8080 in a browser. Screenshots are taken with
headless Chrome (see `shots.json` for the views).

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored make.fun library
(`vendor/makefun-frontend.ts`, unchanged from the kit).

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=tcjwfdzm&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
