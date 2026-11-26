// Router for the Aldermere statistics site: hash routes, one page per
// section, each reached by a link from the header or from another page.
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.
//
//   #/                 home
//   #/population       population
//   #/economy          economy
//   #/health           health
//   #/education        education
//   #/regions          regions
//   #/region/<slug>    one region
//   #/data             datasets and downloads
//   #/about            about and methods

import {
  about, dataPage, economy, education, health, home, missing, population,
  regionDetail, regions, wireDataPage, wireEconomy, wirePopulation, wireRegions,
} from './views.js';

const app = document.getElementById('app');
const titles = {
  '#/': 'Aldermere Statistics — Republic of Aldermere in numbers',
  '#/population': 'Population | Aldermere Statistics',
  '#/economy': 'Economy | Aldermere Statistics',
  '#/health': 'Health | Aldermere Statistics',
  '#/education': 'Education | Aldermere Statistics',
  '#/regions': 'Regions | Aldermere Statistics',
  '#/data': 'Data & downloads | Aldermere Statistics',
  '#/about': 'About | Aldermere Statistics',
};

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  let html = '';
  let wire = null;
  let title = titles['#/'];
  const region = hash.match(/^#\/region\/([^/?]+)/);
  if (hash === '#/' || hash === '') {
    html = home();
  } else if (hash === '#/population') {
    html = population(); wire = wirePopulation; title = titles['#/population'];
  } else if (hash === '#/economy') {
    html = economy(); wire = wireEconomy; title = titles['#/economy'];
  } else if (hash === '#/health') {
    html = health(); title = titles['#/health'];
  } else if (hash === '#/education') {
    html = education(); title = titles['#/education'];
  } else if (hash === '#/regions') {
    html = regions(); wire = wireRegions; title = titles['#/regions'];
  } else if (region) {
    const page = regionDetail(decodeURIComponent(region[1]));
    html = page ?? missing();
    title = page ? `${decodeURIComponent(region[1])} | Aldermere Statistics` : 'Not found | Aldermere Statistics';
  } else if (hash === '#/data') {
    html = dataPage(); wire = wireDataPage; title = titles['#/data'];
  } else if (hash === '#/about') {
    html = about(); title = titles['#/about'];
  } else {
    html = missing(); title = 'Not found | Aldermere Statistics';
  }
  document.title = title;
  app.innerHTML = html;
  document.querySelectorAll('.nav a').forEach((a) => {
    const target = a.getAttribute('href');
    a.classList.toggle('current', target === hash || (target === '#/regions' && region));
  });
  if (wire) wire();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
