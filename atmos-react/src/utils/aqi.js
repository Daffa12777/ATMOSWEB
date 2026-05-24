import { BP, CATS } from '../config';

export function ppmToAqi(ppm) {
  ppm = Math.max(0, ppm);
  for (const [lo, hi, al, ah] of BP) {
    if (ppm >= lo && ppm <= hi) {
      return Math.round((ah - al) / (hi - lo) * (ppm - lo) + al);
    }
  }
  return 300;
}

export function catOf(aqi) {
  return CATS.find(c => aqi >= c.min && aqi <= c.max) || CATS[CATS.length - 1];
}

export function cssVar(v) {
  return getComputedStyle(document.documentElement).getPropertyValue(v).trim();
}

export function hexWash(hex, a) {
  const n = hex.replace('#', '');
  const r = parseInt(n.substr(0, 2), 16),
        g = parseInt(n.substr(2, 2), 16),
        b = parseInt(n.substr(4, 2), 16);
  return `rgba(${r},${g},${b},${a})`;
}

export function setAccent(cat) {
  const hex = cssVar(cat.varc);
  document.documentElement.style.setProperty('--accent', hex);
  document.documentElement.style.setProperty('--accent-wash', hexWash(hex, 0.12));
}
