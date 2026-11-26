// Small formatting helpers for the Aldermere statistics site: thousands
// separators, percentages and compact money figures, all locale-free so the
// output is identical in every browser.

export function thousands(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export function millions(n) {
  return (n / 1000000).toFixed(2) + 'm';
}

export function percent(n, digits = 1) {
  return n.toFixed(digits) + '%';
}

export function dollars(n) {
  return '$' + thousands(Math.round(n));
}

// Escape text that came from our own data files before it goes into HTML, so
// a stray character can never break the page markup.
export function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
