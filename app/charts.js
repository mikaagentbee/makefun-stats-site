// Hand-written SVG charts for the Aldermere statistics site. No library:
// each function takes plain data and returns an SVG string with labelled
// axes, so every chart reads correctly even with scripts that only render
// once, and prints cleanly.

import { esc } from './format.js';

const INK = '#17324a';
const GRID = '#d7e0e8';
const MUTED = '#5d7080';

// A line chart with labelled points. `points` is [{x: label, y: number}],
// `format` turns a y value into its axis label.
export function lineChart({ points, width = 640, height = 260, format, yLabel, color = '#0e6b7a' }) {
  const padL = 56, padR = 14, padT = 32, padB = 34;
  const ys = points.map((p) => p.y);
  const min = Math.min(...ys);
  const max = Math.max(...ys);
  const lo = min - (max - min) * 0.15;
  const hi = max + (max - min) * 0.15;
  const xAt = (i) => padL + (i * (width - padL - padR)) / (points.length - 1);
  const yAt = (v) => padT + ((hi - v) * (height - padT - padB)) / (hi - lo);
  const ticks = 4;
  let grid = '';
  for (let t = 0; t <= ticks; t++) {
    const v = lo + ((hi - lo) * t) / ticks;
    const y = yAt(v);
    grid += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="${GRID}" stroke-width="1"/>`
      + `<text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="${MUTED}">${esc(format(v))}</text>`;
  }
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)},${yAt(p.y).toFixed(1)}`).join(' ');
  const area = `${path} L${xAt(points.length - 1).toFixed(1)},${height - padB} L${xAt(0).toFixed(1)},${height - padB} Z`;
  const dots = points.map((p, i) =>
    `<circle cx="${xAt(i).toFixed(1)}" cy="${yAt(p.y).toFixed(1)}" r="3.5" fill="#fff" stroke="${color}" stroke-width="2">`
    + `<title>${esc(p.x)}: ${esc(format(p.y))}</title></circle>`).join('');
  const labels = points.map((p, i) =>
    `<text x="${xAt(i).toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(p.x)}</text>`).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(yLabel)} trend chart" class="chart">`
    + `<text x="${padL}" y="12" font-size="12" font-weight="700" fill="${INK}">${esc(yLabel)}</text>`
    + grid
    + `<path d="${area}" fill="${color}" opacity="0.10"/>`
    + `<path d="${path}" fill="none" stroke="${color}" stroke-width="2.5"/>`
    + dots + labels + '</svg>';
}

// Horizontal bars, one per item: [{label, value, note}]. Values are shown
// as their share of the largest value, with the real figure printed.
export function barChart({ items, width = 640, barH = 30, gap = 12, format, color = '#0e6b7a' }) {
  const padL = 170;
  const height = items.length * (barH + gap) + 8;
  const max = Math.max(...items.map((i) => i.value));
  const rows = items.map((item, i) => {
    const y = 8 + i * (barH + gap);
    const w = Math.max(2, ((width - padL - 70) * item.value) / max);
    return `<text x="0" y="${y + barH / 2 + 4}" font-size="12" fill="${INK}">${esc(item.label)}</text>`
      + `<rect x="${padL}" y="${y}" width="${w.toFixed(1)}" height="${barH}" rx="3" fill="${color}"/>`
      + `<text x="${padL + w + 8}" y="${y + barH / 2 + 4}" font-size="12" font-weight="700" fill="${INK}">${esc(format(item.value))}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart" class="chart">${rows}</svg>`;
}

// A donut: [{name, share}] with shares summing to 100. The centre carries
// the total label, and a legend lists each slice with its share.
export function donutChart({ items, size = 260, colors, centre }) {
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, inner = r - 34;
  let start = -Math.PI / 2;
  const slices = items.map((item, i) => {
    const a0 = start;
    const a1 = start + (item.share / 100) * Math.PI * 2;
    start = a1;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const ix0 = cx + inner * Math.cos(a1), iy0 = cy + inner * Math.sin(a1);
    const ix1 = cx + inner * Math.cos(a0), iy1 = cy + inner * Math.sin(a0);
    return `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${ix0.toFixed(1)},${iy0.toFixed(1)} A${inner},${inner} 0 ${large} 0 ${ix1.toFixed(1)},${iy1.toFixed(1)} Z" fill="${colors[i % colors.length]}"><title>${esc(item.name)}: ${item.share}%</title></path>`;
  }).join('');
  const legend = items.map((item, i) =>
    `<li><span class="swatch" style="background:${colors[i % colors.length]}"></span>${esc(item.name)} — <strong>${item.share}%</strong></li>`).join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Share donut chart" class="chart donut">${slices}`
    + `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" font-weight="700" fill="${INK}">${esc(centre)}</text>`
    + `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="${MUTED}">of GDP, 2025</text></svg>`
    + `<ul class="legend">${legend}</ul></div>`;
}

// A population pyramid: two age bands per row, men left, women right.
export function pyramid({ rows, width = 640 }) {
  const barH = 34, gap = 8;
  const height = rows.length * (barH + gap) + 26;
  const max = Math.max(...rows.flatMap((r) => [r.men, r.women]));
  const mid = width / 2;
  const body = rows.map((row, i) => {
    const y = 8 + i * (barH + gap);
    const wm = (mid - 70) * (row.men / max);
    const ww = (mid - 70) * (row.women / max);
    return `<text x="${mid - 78}" y="${y + barH / 2 + 4}" text-anchor="end" font-size="12" fill="${INK}">${esc(row.band)}</text>`
      + `<rect x="${(mid - 70 - wm).toFixed(1)}" y="${y}" width="${wm.toFixed(1)}" height="${barH}" rx="3" fill="#0e6b7a"><title>Men ${esc(row.band)}: ${row.men}%</title></rect>`
      + `<rect x="${(mid + 70).toFixed(1)}" y="${y}" width="${ww.toFixed(1)}" height="${barH}" rx="3" fill="#c2703d"><title>Women ${esc(row.band)}: ${row.women}%</title></rect>`
      + `<text x="${(mid - 70 - wm - 6).toFixed(1)}" y="${y + barH / 2 + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${row.men}%</text>`
      + `<text x="${(mid + 70 + ww + 6).toFixed(1)}" y="${y + barH / 2 + 4}" font-size="11" fill="${MUTED}">${row.women}%</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Population pyramid" class="chart">`
    + `<text x="${mid - 70}" y="${height - 8}" text-anchor="end" font-size="12" font-weight="700" fill="${INK}">Men</text>`
    + `<text x="${mid + 70}" y="${height - 8}" font-size="12" font-weight="700" fill="${INK}">Women</text>`
    + body + '</svg>';
}
