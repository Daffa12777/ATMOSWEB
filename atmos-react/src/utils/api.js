import { API_URL } from '../config';
import { ppmToAqi, catOf } from './aqi';

// Nilai awal simulasi (hanya untuk mode Demo)
const sim = { gas: 480, temp: 28.0, hum: 58.0 };

function simStep() {
  sim.gas += (Math.random() - 0.5) * 70 + (480 - sim.gas) * 0.04;
  if (Math.random() < 0.05) sim.gas += 600 + Math.random() * 2200;
  sim.gas = Math.max(360, sim.gas);
  sim.temp += (Math.random() - 0.5) * 0.5 + (28 - sim.temp) * 0.05;
  sim.hum  += (Math.random() - 0.5) * 1.4 + (58 - sim.hum) * 0.05;
  sim.hum   = Math.min(95, Math.max(25, sim.hum));
}

function localClassify(payload) {
  const aqi = ppmToAqi(payload.gas_ppm);
  const c   = catOf(aqi);
  return { ...payload, aqi, category: c.name, is_anomaly: payload.gas_ppm > 1800 };
}

export function toHistEntry(d) {
  return { aqi: d.aqi, gas: d.gas_ppm, temp: d.temperature, hum: d.humidity };
}

/* ── MODE DEMO ── */
export function getDemoReading() {
  simStep();
  const payload = {
    gas_ppm:     +sim.gas.toFixed(1),
    temperature: +sim.temp.toFixed(1),
    humidity:    +sim.hum.toFixed(1),
  };
  return { ...localClassify(payload), src: 'Simulasi', online: true };
}

/* ── MODE LIVE ── */
export async function getLiveReading() {
  try {
    const r = await fetch(API_URL + '/latest');
    if (!r.ok) throw new Error('bad status');
    const d = await r.json();
    if (!d.available) return { waiting: true, online: true, src: 'API ML' };
    return { ...d, src: 'API ML', online: true };
  } catch {
    return { error: true, online: false, src: 'API offline' };
  }
}

export async function getLiveHistory(n) {
  try {
    const r = await fetch(`${API_URL}/history?n=${n}`);
    if (!r.ok) throw new Error('bad status');
    const d = await r.json();
    return (d.items || []).map(toHistEntry);
  } catch {
    return [];
  }
}

// Pintu masuk tunggal yang dipakai hook useAtmos
export async function getReading(mode) {
  return mode === 'live' ? await getLiveReading() : getDemoReading();
}
