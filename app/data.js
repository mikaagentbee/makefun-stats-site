// Aldermere National Statistics — all figures for the fictional Republic of
// Aldermere, compiled by the Aldermere Statistics Office (ASO). Every figure
// below carries its reference year; regional figures add up to the national
// totals on the home page.

export const COUNTRY = {
  name: 'Aldermere',
  fullName: 'Republic of Aldermere',
  capital: 'Port Alder',
  currency: 'Aldermere crown (ALC)',
  areaKm2: 48210,
  population2025: 4284000,
  source: 'Aldermere Statistics Office, Statistical Yearbook 2025',
};

export const KEY_STATS = [
  { label: 'Population', value: '4.28m', detail: '2025 estimate', page: '#/population' },
  { label: 'GDP', value: '$68.4bn', detail: '2025, current prices', page: '#/economy' },
  { label: 'GDP per capita', value: '$15,970', detail: '2025', page: '#/economy' },
  { label: 'Life expectancy', value: '78.6 yrs', detail: '2024, at birth', page: '#/health' },
  { label: 'Unemployment', value: '4.1%', detail: 'Q3 2025', page: '#/economy' },
  { label: 'Adult literacy', value: '98.4%', detail: '2024 census', page: '#/education' },
];

// Population in thousands, 2015-2025. Growth averages about 0.8% a year.
export const POPULATION_SERIES = [
  { year: 2015, pop: 3982 }, { year: 2016, pop: 4014 }, { year: 2017, pop: 4049 },
  { year: 2018, pop: 4087 }, { year: 2019, pop: 4124 }, { year: 2020, pop: 4158 },
  { year: 2021, pop: 4186 }, { year: 2022, pop: 4214 }, { year: 2023, pop: 4243 },
  { year: 2024, pop: 4264 }, { year: 2025, pop: 4284 },
];

// Age structure by census year, shares of total population.
export const AGE_STRUCTURE = {
  2015: { young: 19.4, working: 67.1, older: 13.5 },
  2020: { young: 18.5, working: 66.8, older: 14.7 },
  2025: { young: 17.8, working: 66.4, older: 15.8 },
};

export const VITAL_STATS = [
  { label: 'Births, 2024', value: '41,230', note: '9.6 per 1,000 people' },
  { label: 'Deaths, 2024', value: '33,840', note: '7.9 per 1,000 people' },
  { label: 'Net migration, 2024', value: '+13,900', note: '3.2 per 1,000 people' },
  { label: 'Urban population', value: '71.2%', note: '3.05m people, 2025' },
  { label: 'Median age', value: '38.4 yrs', note: '2025 estimate' },
  { label: 'Households', value: '1.62m', note: 'average size 2.6, 2024' },
];

// GDP in $bn, current prices, 2015-2025.
export const GDP_SERIES = [
  { year: 2015, gdp: 52.1 }, { year: 2016, gdp: 53.8 }, { year: 2017, gdp: 55.9 },
  { year: 2018, gdp: 58.2 }, { year: 2019, gdp: 60.4 }, { year: 2020, gdp: 58.9 },
  { year: 2021, gdp: 62.3 }, { year: 2022, gdp: 65.1 }, { year: 2023, gdp: 66.8 },
  { year: 2024, gdp: 67.5 }, { year: 2025, gdp: 68.4 },
];

export const SECTORS_2025 = [
  { name: 'Services', share: 61.2, note: 'Trade, finance, tourism, public services' },
  { name: 'Industry', share: 24.6, note: 'Food processing, textiles, ship repair' },
  { name: 'Construction', share: 7.4, note: 'Housing and public works' },
  { name: 'Agriculture', share: 6.8, note: 'Grains, orchards, fisheries' },
];

export const ECONOMY_INDICATORS = [
  { label: 'GDP growth, 2025', value: '+1.3%', note: 'Real, year on year' },
  { label: 'Inflation (CPI), Oct 2025', value: '2.4%', note: 'Year on year' },
  { label: 'Unemployment, Q3 2025', value: '4.1%', note: 'Labour force survey' },
  { label: 'Exports, 2024', value: '$21.6bn', note: 'Goods and services' },
  { label: 'Imports, 2024', value: '$23.1bn', note: 'Goods and services' },
  { label: 'Public debt', value: '38.2% of GDP', note: 'End 2024' },
];

export const TRADE_PARTNERS = [
  { partner: 'Meridian Union', exports: 6.8, imports: 7.4 },
  { partner: 'North Coast States', exports: 4.9, imports: 5.1 },
  { partner: 'Southern Isles', exports: 3.2, imports: 2.8 },
  { partner: 'Eastern Confederation', exports: 2.7, imports: 3.6 },
  { partner: 'All other partners', exports: 4.0, imports: 4.2 },
];

export const HEALTH = [
  { label: 'Life expectancy at birth', value: '78.6 years', note: '2024; women 81.2, men 76.1' },
  { label: 'Infant mortality', value: '4.2 per 1,000', note: 'Live births, 2024' },
  { label: 'Hospital beds', value: '3.4 per 1,000', note: 'Public and private, 2024' },
  { label: 'Doctors', value: '2.9 per 1,000', note: 'Registered, 2024' },
  { label: 'Childhood vaccination', value: '96.8%', note: 'Full schedule, age 2, 2024' },
  { label: 'Health spending', value: '7.9% of GDP', note: '2024, public and private' },
];

export const HEALTH_CAUSES = [
  { cause: 'Heart disease', share: 24.1 },
  { cause: 'Cancers', share: 21.8 },
  { cause: 'Respiratory disease', share: 9.6 },
  { cause: 'Stroke', share: 7.9 },
  { cause: 'Accidents', share: 5.4 },
  { cause: 'All other causes', share: 31.2 },
];

export const EDUCATION = [
  { label: 'Adult literacy', value: '98.4%', note: 'Age 15+, 2024 census' },
  { label: 'Primary enrolment', value: '99.1%', note: 'Net rate, 2024' },
  { label: 'Secondary enrolment', value: '96.3%', note: 'Net rate, 2024' },
  { label: 'Tertiary enrolment', value: '58.7%', note: 'Gross rate, 2024' },
  { label: 'Schools', value: '1,842', note: 'Primary and secondary, 2024' },
  { label: 'Teachers', value: '31,240', note: 'Full-time equivalent, 2024' },
];

export const ATTAINMENT = [
  { level: 'No formal schooling', share: 1.6 },
  { level: 'Primary', share: 18.2 },
  { level: 'Secondary', share: 44.9 },
  { level: 'Vocational', share: 12.1 },
  { level: 'University degree', share: 23.2 },
];

// Regional figures add up to the national totals: populations sum to 4,284,000.
export const REGIONS = [
  { slug: 'central', name: 'Aldermere Central', capital: 'Port Alder', pop: 1205000, area: 3840, gdpPc: 21400, unemp: 3.4, urban: 88.1, desc: 'The capital region: government, finance and the port of Port Alder. Densest region and the highest income per person.' },
  { slug: 'northgate', name: 'Northgate', capital: 'Kestrel Falls', pop: 912000, area: 11240, gdpPc: 14800, unemp: 4.0, urban: 64.2, desc: 'Northern highlands and grain country, with food processing around Kestrel Falls and the northern rail corridor.' },
  { slug: 'eastvale', name: 'Eastvale', capital: 'Millbrook', pop: 684000, area: 7960, gdpPc: 13200, unemp: 4.6, urban: 58.7, desc: 'River valleys and orchards in the east; textiles and light manufacturing centred on Millbrook.' },
  { slug: 'southshore', name: 'Southshore', capital: 'Harbourlight', pop: 738000, area: 6920, gdpPc: 15900, unemp: 3.9, urban: 72.4, desc: 'The southern coast: tourism, fisheries and ship repair around Harbourlight, the second port.' },
  { slug: 'westmoor', name: 'Westmoor', capital: 'Dunmere', pop: 521000, area: 12480, gdpPc: 11800, unemp: 5.2, urban: 49.8, desc: 'Wide moorland and forestry in the west; the most rural region, with the lowest density in the country.' },
  { slug: 'tarn', name: 'Isle of Tarn', capital: 'Tarnmouth', pop: 224000, area: 5770, gdpPc: 12700, unemp: 4.8, urban: 55.3, desc: 'The offshore island: fishing, wind power and a growing visitor economy reached by ferry from Southshore.' },
];

export const RELEASES = [
  { date: '2026-11-20', title: 'Labour Force Survey, Q3 2025', note: 'Unemployment 4.1%, down from 4.3% in Q2.' },
  { date: '2026-11-12', title: 'Consumer Prices, October 2025', note: 'Inflation 2.4% year on year.' },
  { date: '2026-11-03', title: 'Regional GDP, 2024 (revised)', note: 'Central region revised up to $21,400 per person.' },
  { date: '2026-10-28', title: 'Population Estimate, mid-2025', note: 'Population 4.284 million; growth 0.8%.' },
  { date: '2026-10-15', title: 'Education Statistics, 2024', note: 'Tertiary enrolment 58.7%, a new high.' },
];

export const DATASETS = [
  { id: 'pop-2015-2025', title: 'Population by year, 2015–2025', rows: 11, updated: '2026-10-28', file: 'data/population-2015-2025.csv' },
  { id: 'gdp-2015-2025', title: 'GDP by year, 2015–2025', rows: 11, updated: '2026-11-03', file: 'data/gdp-2015-2025.csv' },
  { id: 'regions-2025', title: 'Regional indicators, 2025', rows: 6, updated: '2026-11-03', file: 'data/regions-2025.csv' },
  { id: 'trade-2024', title: 'Trade by partner, 2024', rows: 5, updated: '2026-09-18', file: 'data/trade-2024.csv' },
];
