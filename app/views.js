// Page renderers for the Aldermere statistics site. Each function returns
// the HTML for one hash route and wires up that page's controls (year
// buttons, tabs, sortable tables, search) after it is placed on screen.
// All figures come from data.js; nothing is fetched.

import {
  AGE_STRUCTURE, ATTAINMENT, COUNTRY, DATASETS, ECONOMY_INDICATORS,
  EDUCATION, GDP_SERIES, HEALTH, HEALTH_CAUSES, KEY_STATS, POPULATION_SERIES,
  REGIONS, RELEASES, SECTORS_2025, TRADE_PARTNERS, VITAL_STATS,
} from './data.js';
import { barChart, donutChart, lineChart, pyramid } from './charts.js';
import { esc, thousands } from './format.js';

const SECTOR_COLORS = ['#0e6b7a', '#c2703d', '#4a7d4f', '#7a5a8c'];
const SOURCE = 'Source: Aldermere Statistics Office (ASO).';

function statCards(stats) {
  return `<div class="stat-grid">` + stats.map((s) =>
    `<a class="stat-card" href="${s.page ?? '#/data'}"><span class="stat-value">${esc(s.value)}</span>`
    + `<span class="stat-label">${esc(s.label)}</span><span class="stat-detail">${esc(s.detail ?? s.note ?? '')}</span></a>`).join('') + `</div>`;
}

function sourceLine(text) {
  return `<p class="source-line">${esc(text)}</p>`;
}

function indicatorTable(rows) {
  return `<table class="data-table"><thead><tr><th>Indicator</th><th>Latest</th><th>Note</th></tr></thead><tbody>`
    + rows.map((r) => `<tr><td>${esc(r.label)}</td><td><strong>${esc(r.value)}</strong></td><td>${esc(r.note)}</td></tr>`).join('')
    + `</tbody></table>`;
}

export function home() {
  const popPoints = POPULATION_SERIES.map((p) => ({ x: String(p.year), y: p.pop }));
  const regionBars = [...REGIONS].sort((a, b) => b.pop - a.pop)
    .map((r) => ({ label: r.name, value: r.pop }));
  return `
  <section class="hero">
    <p class="eyebrow">Official statistics · Republic of Aldermere</p>
    <h1>Aldermere in numbers</h1>
    <p class="lede">The country's population, economy, health and education — published
    by the Aldermere Statistics Office, free for everyone to use, with every
    figure dated and sourced.</p>
    <p class="hero-meta">Population <strong>4.28 million</strong> (2025) · Area <strong>48,210 km²</strong> ·
    Capital <strong>Port Alder</strong> · Currency <strong>Aldermere crown (ALC)</strong></p>
  </section>
  ${statCards(KEY_STATS)}
  <section class="panel">
    <h2>Population, 2015–2025</h2>
    <p>Aldermere's population grew from 3.98 million in 2015 to 4.28 million in
    2025 — about 0.8% a year, driven by births and net migration.</p>
    ${lineChart({ points: popPoints, format: (v) => (v / 1000).toFixed(1) + 'm', yLabel: 'Population (millions)' })}
    ${sourceLine('Source: ASO mid-year population estimates, 2015–2025.')}
    <p><a class="button" href="#/population">Explore population →</a></p>
  </section>
  <section class="panel two-col">
    <div>
      <h2>What the economy is made of</h2>
      <p>Services are three-fifths of GDP; industry about a quarter. The full
      breakdown, growth and trade are on the economy page.</p>
      ${donutChart({ items: SECTORS_2025, centre: '$68.4bn', colors: SECTOR_COLORS })}
      ${sourceLine('Source: ASO national accounts, 2025. Shares of GDP.')}
    </div>
    <div>
      <h2>People by region</h2>
      <p>Six regions, from 224,000 people on the Isle of Tarn to 1.21 million in
      the capital region. Click a region to see its profile.</p>
      ${barChart({ items: regionBars, format: (v) => thousands(v), color: '#4a7d4f' })}
      <p class="region-links">${REGIONS.map((r) => `<a href="#/region/${r.slug}">${esc(r.name)}</a>`).join(' · ')}</p>
      ${sourceLine('Source: ASO regional population estimates, 2025.')}
    </div>
  </section>
  <section class="panel">
    <h2>Latest releases</h2>
    <ul class="releases">
      ${RELEASES.map((r) => `<li><span class="rel-date">${esc(r.date)}</span><strong>${esc(r.title)}</strong> — ${esc(r.note)}</li>`).join('')}
    </ul>
    <p><a class="button" href="#/data">Browse all datasets →</a></p>
  </section>
  <section class="panel note-panel">
    <h2>How to use these figures</h2>
    <p>Every figure on this site names its source and reference year. Regional
    figures add up to the national totals. Download the underlying tables as
    CSV from the <a href="#/data">data page</a>, and read the
    <a href="#/about">methods note</a> for definitions and revision policy.</p>
  </section>`;
}

const PYRAMID_2025 = [
  { band: '0–14', men: 9.1, women: 8.7 },
  { band: '15–24', men: 6.3, women: 6.0 },
  { band: '25–44', men: 14.8, women: 14.2 },
  { band: '45–64', men: 12.4, women: 12.7 },
  { band: '65+', men: 6.7, women: 9.1 },
];

export function population() {
  const popPoints = POPULATION_SERIES.map((p) => ({ x: String(p.year), y: p.pop }));
  return `
  <section class="page-head">
    <p class="eyebrow">People</p>
    <h1>Population</h1>
    <p class="lede">4.28 million people at mid-2025, growing about 0.8% a year. The
    population is ageing slowly: 15.8% are now 65 or older, up from 13.5% in 2015.</p>
  </section>
  <section class="panel">
    <h2>Population trend</h2>
    ${lineChart({ points: popPoints, format: (v) => (v / 1000).toFixed(2) + 'm', yLabel: 'Population (millions)' })}
    ${sourceLine('Source: ASO mid-year population estimates, 2015–2025.')}
  </section>
  <section class="panel">
    <h2>Age structure — pick a year</h2>
    <div class="year-buttons" role="group" aria-label="Census year">
      <button data-year="2015">2015</button>
      <button data-year="2020">2020</button>
      <button data-year="2025" class="active">2025</button>
    </div>
    <div id="age-bars"></div>
    <p id="age-caption" class="muted"></p>
    ${sourceLine('Source: ASO censuses 2015 and 2020; 2025 estimate. Shares of total population.')}
  </section>
  <section class="panel">
    <h2>Age and sex, 2025</h2>
    <p>Men are 49.3% of the population, women 50.7%. The pyramid is widest at
    ages 25–44 — the working-age cohorts.</p>
    ${pyramid({ rows: PYRAMID_2025 })}
    ${sourceLine('Source: ASO population estimate, mid-2025. Shares of total population.')}
  </section>
  <section class="panel">
    <h2>Births, deaths and movement</h2>
    ${indicatorTable(VITAL_STATS)}
    ${sourceLine('Source: ASO vital statistics 2024; urban share and households, 2025.')}
  </section>`;
}

export function wirePopulation() {
  const bars = document.getElementById('age-bars');
  const caption = document.getElementById('age-caption');
  if (!bars) return;
  const draw = (year) => {
    const a = AGE_STRUCTURE[year];
    bars.innerHTML = barChart({
      items: [
        { label: 'Aged 0–14', value: a.young },
        { label: 'Aged 15–64', value: a.working },
        { label: 'Aged 65+', value: a.older },
      ],
      format: (v) => v.toFixed(1) + '%',
      color: '#0e6b7a',
    });
    caption.textContent = `In ${year}, ${a.young.toFixed(1)}% of people were under 15, `
      + `${a.working.toFixed(1)}% were of working age and ${a.older.toFixed(1)}% were 65 or older.`;
    document.querySelectorAll('.year-buttons button').forEach((b) =>
      b.classList.toggle('active', b.dataset.year === String(year)));
  };
  document.querySelectorAll('.year-buttons button').forEach((b) =>
    b.addEventListener('click', () => draw(Number(b.dataset.year))));
  draw(2025);
}

export function economy() {
  const gdpPoints = GDP_SERIES.map((g) => ({ x: String(g.year), y: g.gdp }));
  return `
  <section class="page-head">
    <p class="eyebrow">Money</p>
    <h1>Economy</h1>
    <p class="lede">GDP of $68.4 billion in 2025 — $15,970 per person. Growth was 1.3%
    in real terms, with inflation at 2.4% and unemployment at 4.1%.</p>
  </section>
  <section class="panel">
    <div class="tabs" role="tablist" aria-label="Economy sections">
      <button role="tab" data-tab="overview" class="active">Overview</button>
      <button role="tab" data-tab="trade">Trade</button>
      <button role="tab" data-tab="prices">Prices &amp; jobs</button>
    </div>
    <div id="tab-overview" class="tab-panel">
      <h2>GDP, 2015–2025</h2>
      <p>Output dipped in 2020 and has grown every year since, passing its
      pre-2020 level in 2021.</p>
      ${lineChart({ points: gdpPoints, format: (v) => '$' + v.toFixed(0) + 'bn', yLabel: 'GDP ($bn, current prices)', color: '#c2703d' })}
      ${sourceLine('Source: ASO national accounts, 2015–2025.')}
      <h2>Structure of the economy</h2>
      ${donutChart({ items: SECTORS_2025, centre: '$68.4bn', colors: SECTOR_COLORS })}
      <ul class="sector-notes">${SECTORS_2025.map((s) => `<li><strong>${esc(s.name)} (${s.share}%)</strong> — ${esc(s.note)}</li>`).join('')}</ul>
      ${sourceLine('Source: ASO national accounts, 2025.')}
    </div>
    <div id="tab-trade" class="tab-panel" hidden>
      <h2>Trade by partner, 2024</h2>
      <p>Aldermere exported $21.6bn and imported $23.1bn in 2024. The Meridian
      Union is the largest partner on both sides.</p>
      <table class="data-table"><thead><tr><th>Partner</th><th>Exports ($bn)</th><th>Imports ($bn)</th></tr></thead><tbody>
      ${TRADE_PARTNERS.map((t) => `<tr><td>${esc(t.partner)}</td><td>${t.exports.toFixed(1)}</td><td>${t.imports.toFixed(1)}</td></tr>`).join('')}
      </tbody></table>
      ${sourceLine('Source: ASO trade statistics, 2024. Goods and services.')}
    </div>
    <div id="tab-prices" class="tab-panel" hidden>
      <h2>Prices and jobs</h2>
      ${indicatorTable(ECONOMY_INDICATORS)}
      ${sourceLine('Sources: ASO national accounts, CPI release October 2025, Labour Force Survey Q3 2025.')}
    </div>
  </section>`;
}

export function wireEconomy() {
  document.querySelectorAll('.tabs button').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tabs button').forEach((b) => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.tab-panel').forEach((p) => {
        p.hidden = p.id !== `tab-${btn.dataset.tab}`;
      });
    });
  });
}

export function health() {
  return `
  <section class="page-head">
    <p class="eyebrow">Wellbeing</p>
    <h1>Health</h1>
    <p class="lede">People in Aldermere live 78.6 years on average — 81.2 for women and
    76.1 for men. Infant mortality is 4.2 per 1,000 live births.</p>
  </section>
  <section class="panel">
    <h2>Key health indicators</h2>
    ${indicatorTable(HEALTH)}
    ${sourceLine('Sources: ASO health statistics 2024; Ministry of Health registers.')}
  </section>
  <section class="panel">
    <h2>What people die of, 2024</h2>
    <p>Heart disease and cancers together account for almost half of all deaths.</p>
    ${barChart({ items: HEALTH_CAUSES.map((c) => ({ label: c.cause, value: c.share })), format: (v) => v.toFixed(1) + '%', color: '#7a5a8c' })}
    ${sourceLine('Source: ASO causes-of-death register, 2024. Shares of all deaths.')}
  </section>
  <section class="panel">
    <h2>Reading the figures</h2>
    <p>Life expectancy is the average length of life for a child born in 2024
    if death rates at each age stayed as they were that year. Hospital beds
    count public and private beds in use; doctors are registered practitioners
    in active practice.</p>
  </section>`;
}

export function education() {
  return `
  <section class="page-head">
    <p class="eyebrow">Learning</p>
    <h1>Education</h1>
    <p class="lede">98.4% of adults can read and write. Nearly every child is in primary
    school, and 58.7% of young people go on to tertiary education.</p>
  </section>
  <section class="panel">
    <h2>Key education indicators</h2>
    ${indicatorTable(EDUCATION)}
    ${sourceLine('Sources: ASO education statistics 2024; census 2024.')}
  </section>
  <section class="panel">
    <h2>Highest level reached, adults 25–64</h2>
    <p>Almost a quarter of working-age adults hold a university degree; 44.9%
    finished secondary school as their highest level.</p>
    ${barChart({ items: ATTAINMENT.map((a) => ({ label: a.level, value: a.share })), format: (v) => v.toFixed(1) + '%', color: '#4a7d4f' })}
    ${sourceLine('Source: ASO census 2024. Shares of adults aged 25–64.')}
  </section>`;
}

export function regions() {
  return `
  <section class="page-head">
    <p class="eyebrow">Places</p>
    <h1>Regions</h1>
    <p class="lede">Six regions make up Aldermere. Click a column heading to sort the
    table; click a region name for its full profile.</p>
  </section>
  <section class="panel">
    <table class="data-table" id="regions-table">
      <thead><tr>
        <th><button class="sort" data-key="name">Region</button></th>
        <th><button class="sort" data-key="pop">Population</button></th>
        <th><button class="sort" data-key="area">Area (km²)</button></th>
        <th><button class="sort" data-key="density">Density (/km²)</button></th>
        <th><button class="sort" data-key="gdpPc">GDP per person ($)</button></th>
        <th><button class="sort" data-key="unemp">Unemployment (%)</button></th>
      </tr></thead>
      <tbody id="regions-body"></tbody>
    </table>
    ${sourceLine('Source: ASO regional statistics, 2025. Density = population ÷ area.')}
  </section>
  <section class="panel">
    <h2>Regional profiles</h2>
    <ul class="region-cards">
      ${REGIONS.map((r) => `<li><a href="#/region/${r.slug}"><strong>${esc(r.name)}</strong><span>${thousands(r.pop)} people · capital ${esc(r.capital)}</span></a></li>`).join('')}
    </ul>
  </section>`;
}

export function wireRegions() {
  const body = document.getElementById('regions-body');
  if (!body) return;
  let key = 'pop';
  let dir = -1;
  const draw = () => {
    const rows = [...REGIONS].sort((a, b) => {
      const va = key === 'density' ? a.pop / a.area : a[key];
      const vb = key === 'density' ? b.pop / b.area : b[key];
      return (va < vb ? -1 : va > vb ? 1 : 0) * dir;
    });
    body.innerHTML = rows.map((r) => `<tr>
      <td><a href="#/region/${r.slug}"><strong>${esc(r.name)}</strong></a></td>
      <td>${thousands(r.pop)}</td><td>${thousands(r.area)}</td>
      <td>${(r.pop / r.area).toFixed(1)}</td><td>${thousands(r.gdpPc)}</td><td>${r.unemp.toFixed(1)}</td>
    </tr>`).join('');
    document.querySelectorAll('#regions-table .sort').forEach((b) =>
      b.classList.toggle('sorted', b.dataset.key === key));
  };
  document.querySelectorAll('#regions-table .sort').forEach((b) =>
    b.addEventListener('click', () => {
      if (b.dataset.key === key) dir *= -1;
      else { key = b.dataset.key; dir = key === 'name' ? 1 : -1; }
      draw();
    }));
  draw();
}

export function regionDetail(slug) {
  const r = REGIONS.find((x) => x.slug === slug);
  if (!r) return null;
  const density = (r.pop / r.area).toFixed(1);
  const share = ((r.pop / COUNTRY.population2025) * 100).toFixed(1);
  return `
  <section class="page-head">
    <p class="eyebrow"><a href="#/regions">Regions</a> · ${esc(r.name)}</p>
    <h1>${esc(r.name)}</h1>
    <p class="lede">${esc(r.desc)}</p>
  </section>
  <section class="panel">
    <div class="stat-grid">
      <div class="stat-card"><span class="stat-value">${thousands(r.pop)}</span><span class="stat-label">Population</span><span class="stat-detail">${share}% of Aldermere</span></div>
      <div class="stat-card"><span class="stat-value">${esc(r.capital)}</span><span class="stat-label">Regional capital</span><span class="stat-detail">Area ${thousands(r.area)} km²</span></div>
      <div class="stat-card"><span class="stat-value">${density}</span><span class="stat-label">People per km²</span><span class="stat-detail">National average 88.9</span></div>
      <div class="stat-card"><span class="stat-value">$${thousands(r.gdpPc)}</span><span class="stat-label">GDP per person</span><span class="stat-detail">2024</span></div>
      <div class="stat-card"><span class="stat-value">${r.unemp.toFixed(1)}%</span><span class="stat-label">Unemployment</span><span class="stat-detail">Q3 2025</span></div>
      <div class="stat-card"><span class="stat-value">${r.urban.toFixed(1)}%</span><span class="stat-label">Urban population</span><span class="stat-detail">2025 estimate</span></div>
    </div>
    ${sourceLine('Source: ASO regional statistics, 2025; regional GDP 2024.')}
    <p><a class="button" href="#/regions">← All regions</a></p>
  </section>`;
}

export function dataPage() {
  return `
  <section class="page-head">
    <p class="eyebrow">Open data</p>
    <h1>Data &amp; downloads</h1>
    <p class="lede">The tables behind this site, as CSV files you can download and reuse.
    Type to filter the list.</p>
  </section>
  <section class="panel">
    <label class="search-label" for="dataset-search">Filter datasets</label>
    <input id="dataset-search" type="search" placeholder="Try “population” or “trade”…" autocomplete="off">
    <table class="data-table"><thead><tr><th>Dataset</th><th>Rows</th><th>Updated</th><th>Download</th></tr></thead>
    <tbody id="dataset-body">
      ${DATASETS.map((d) => `<tr><td><strong>${esc(d.title)}</strong></td><td>${d.rows}</td><td>${esc(d.updated)}</td><td><a href="${esc(d.file)}" download>CSV ↓</a></td></tr>`).join('')}
    </tbody></table>
    <p class="muted">All files are free to reuse with credit to the Aldermere Statistics
    Office. Figures may be revised; the “Updated” date is the last revision.</p>
  </section>`;
}

export function wireDataPage() {
  const input = document.getElementById('dataset-search');
  const body = document.getElementById('dataset-body');
  if (!input || !body) return;
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    body.querySelectorAll('tr').forEach((tr) => {
      tr.hidden = q !== '' && !tr.textContent.toLowerCase().includes(q);
    });
  });
}

export function about() {
  return `
  <section class="page-head">
    <p class="eyebrow">About</p>
    <h1>About this site</h1>
    <p class="lede">This site is published by the Aldermere Statistics Office (ASO), the
    country's official statistics agency, and is updated as new releases come out.</p>
  </section>
  <section class="panel">
    <h2>Methods in brief</h2>
    <p>Population figures are mid-year estimates built from the census, births,
    deaths and migration records. GDP follows the national accounts; the 2020
    dip reflects the pandemic year. Regional GDP is allocated by where output
    is produced, not where workers live. Unemployment comes from the quarterly
    Labour Force Survey of 12,000 households.</p>
    <h2>Revisions</h2>
    <p>Figures are revised when better data arrive — for example, regional GDP
    for 2024 was revised on 2026-11-03. Each dataset page shows its last
    update date, and the release calendar below lists what is coming next.</p>
    <h2>Next releases</h2>
    <ul class="releases">
      <li><span class="rel-date">2026-12-09</span><strong>Consumer Prices, November 2025</strong></li>
      <li><span class="rel-date">2026-12-16</span><strong>Labour Force Survey, Q4 2025</strong></li>
      <li><span class="rel-date">2027-01-20</span><strong>National Accounts, 2025 (first estimate)</strong></li>
    </ul>
    <h2>Contact</h2>
    <p>Aldermere Statistics Office, 14 Harbour Road, Port Alder. Write to
    <strong>hello@statistics.aldermere.example</strong> — the address is a
    demonstration address for this fictional country; the office itself is
    fictional, as is every figure on this site.</p>
  </section>`;
}

export function missing() {
  return `
  <section class="page-head">
    <p class="eyebrow">Not found</p>
    <h1>That page does not exist</h1>
    <p class="lede">The address you followed is not one of this site's pages. Try one of
    the sections below.</p>
    <p><a class="button" href="#/">Back to the home page →</a></p>
  </section>`;
}
