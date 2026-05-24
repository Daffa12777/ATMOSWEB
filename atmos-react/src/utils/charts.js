import { cssVar, hexWash } from './aqi';
import { CATS } from '../config';

/* ── smooth bezier path ── */
export function smoothPath(pts) {
  if (pts.length < 2) return '';
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], cx = (a.x + b.x) / 2;
    d += ` C ${cx} ${a.y}, ${cx} ${b.y}, ${b.x} ${b.y}`;
  }
  return d;
}

/* ── grafik tren utama ── */
export function drawChart(svgEl, history) {
  if (!svgEl) return;
  const W = 820, H = 280, padL = 40, padR = 44, padT = 16, padB = 26;
  const maxA = Math.max(110, ...history.map(h => h.aqi)) * 1.15;
  const xs = i => padL + (W - padL - padR) * (history.length <= 1 ? 0 : i / (history.length - 1));
  const ys = v => padT + (H - padT - padB) * (1 - v / maxA);

  let g = '';
  [0, 25, 50, 75, 100].forEach(v => {
    if (v <= maxA) {
      const y = ys(v);
      g += `<line class="gridline" x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke-dasharray="3 5"/>`;
      g += `<text class="axis-lbl" x="6" y="${y + 4}">${v}</text>`;
    }
  });

  const pts = history.map((h, i) => ({ x: xs(i), y: ys(h.aqi) }));
  if (pts.length >= 2) {
    const line = smoothPath(pts);
    const area = `${line} L ${pts[pts.length - 1].x} ${ys(0)} L ${pts[0].x} ${ys(0)} Z`;
    const acc  = cssVar('--red-600');
    g += `<defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stop-color="${acc}" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="${acc}" stop-opacity="0"/>
          </linearGradient></defs>`;
    g += `<path d="${area}" fill="url(#ag)"/>`;
    g += `<path class="area-line" d="${line}"/>`;
    pts.forEach(p => { g += `<circle cx="${p.x}" cy="${p.y}" r="3.5" fill="#fff" stroke="${acc}" stroke-width="2"/>`; });
    const last  = pts[pts.length - 1];
    const lastV = history[history.length - 1].aqi;
    g += `<circle class="dot-now" cx="${last.x}" cy="${last.y}" r="5"/>`;
    g += `<rect class="now-tag" x="${last.x - 16}" y="${last.y - 34}" width="34" height="22" rx="6"/>`;
    g += `<text class="now-tag-txt" x="${last.x + 1}" y="${last.y - 19}" text-anchor="middle">${lastV}</text>`;
  }
  svgEl.innerHTML = g;
}

/* ── gauge setengah lingkaran ── */
function polar(cx, cy, r, deg) {
  const rad = (deg - 180) * Math.PI / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}
function arc(cx, cy, r, a0, a1) {
  const p0 = polar(cx, cy, r, a0), p1 = polar(cx, cy, r, a1);
  const large = (a1 - a0) > 180 ? 1 : 0;
  return `M ${p0.x} ${p0.y} A ${r} ${r} 0 ${large} 1 ${p1.x} ${p1.y}`;
}
export function drawGauge(svgEl, aqi) {
  if (!svgEl) return;
  const cx = 120, cy = 118, r = 92;
  const segs = [
    { from: 0,   to: 50,  c: cssVar('--good') },
    { from: 50,  to: 100, c: cssVar('--moderate') },
    { from: 100, to: 150, c: cssVar('--unhealthy') },
    { from: 150, to: 200, c: cssVar('--hazardous') },
  ];
  const v2deg = v => Math.max(0, Math.min(180, v / 200 * 180));
  let g = '';
  segs.forEach(s => {
    g += `<path d="${arc(cx, cy, r, v2deg(s.from), v2deg(s.to))}" stroke="${s.c}" stroke-width="16" fill="none" stroke-linecap="round"/>`;
  });
  [[0, 0], [50, 50], [100, 100], [150, 150], [200, '200+']].forEach(([v, lbl]) => {
    const p = polar(cx, cy, r + 20, v2deg(v));
    g += `<text x="${p.x}" y="${p.y + 4}" text-anchor="middle" class="axis-lbl">${lbl}</text>`;
  });
  const deg = v2deg(Math.min(200, aqi));
  const tip = polar(cx, cy, r - 10, deg);
  g += `<line x1="${cx}" y1="${cy}" x2="${tip.x}" y2="${tip.y}" stroke="${cssVar('--ink')}" stroke-width="3.5" stroke-linecap="round"/>`;
  g += `<circle cx="${cx}" cy="${cy}" r="7" fill="${cssVar('--ink')}"/>`;
  svgEl.innerHTML = g;
}

/* ── bar gas ── */
export function drawGasBars(svgEl, history) {
  if (!svgEl) return;
  const W = 200, H = 50, n = 22;
  const data = history.slice(-n).map(h => h.gas);
  if (!data.length) { svgEl.innerHTML = ''; return; }
  const mx = Math.max(...data, 800);
  const bw = W / n;
  let g = '';
  data.forEach((v, i) => {
    const bh = Math.max(3, (v / mx) * (H - 4));
    g += `<rect x="${i * bw + 1}" y="${H - bh}" width="${bw - 2.5}" height="${bh}" rx="2" fill="${cssVar('--red-500')}" opacity="${0.45 + 0.55 * i / n}"/>`;
  });
  svgEl.innerHTML = g;
}

/* ── wave (suhu / kelembaban) ── */
export function drawWave(svgEl, vals, color) {
  if (!svgEl) return;
  const W = 200, H = 50, p = 4;
  if (vals.length < 2) { svgEl.innerHTML = ''; return; }
  const data = vals.slice(-24);
  const mn = Math.min(...data), mx = Math.max(...data), rng = (mx - mn) || 1;
  const pts = data.map((v, i) => ({ x: p + (W - 2 * p) * i / (data.length - 1), y: p + (H - 2 * p) * (1 - (v - mn) / rng) }));
  const line = smoothPath(pts);
  const area = `${line} L ${pts[pts.length - 1].x} ${H} L ${pts[0].x} ${H} Z`;
  svgEl.innerHTML = `
    <defs><linearGradient id="wg_${svgEl.id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%"   stop-color="${color}" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
    </linearGradient></defs>
    <path d="${area}" fill="url(#wg_${svgEl.id})"/>
    <path d="${line}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
}

/* ── sparkline kartu AQI ── */
export function drawAqiSpark(svgEl, history) {
  if (!svgEl) return;
  const W = 240, H = 60, p = 4;
  const data = history.slice(-30).map(h => h.aqi);
  if (data.length < 2) { svgEl.innerHTML = ''; return; }
  const mn = Math.min(...data), mx = Math.max(...data), rng = (mx - mn) || 1;
  const pts  = data.map((v, i) => ({ x: p + (W - 2 * p) * i / (data.length - 1), y: p + (H - 2 * p) * (1 - (v - mn) / rng) }));
  const line = smoothPath(pts);
  const last = pts[pts.length - 1];
  svgEl.innerHTML = `
    <path d="${line}" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="${last.x}" cy="${last.y}" r="3.5" fill="#fff"/>`;
}
