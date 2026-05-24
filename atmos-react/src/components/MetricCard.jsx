import { useEffect, useRef } from 'react';
import { drawGasBars, drawWave } from '../utils/charts';
import { cssVar } from '../utils/aqi';

/* helper chip labels */
function tempChip(t)  { if (t < 24) return ['Cool','neutral']; if (t <= 30) return ['Comfortable','ok']; return ['Warm','neutral']; }
function humChip(h)   { if (h < 40) return ['Dry','neutral'];  if (h <= 70) return ['Moderate','ok'];    return ['Humid','neutral']; }

/* SVG icons per type */
const ICONS = {
  gas: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.5 19a4.5 4.5 0 1 0 0-9H17a5 5 0 1 0-9.9-1.3A3.5 3.5 0 1 0 6 19z"/>
    </svg>
  ),
  temp: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 14.76V5a2 2 0 0 0-4 0v9.76a4 4 0 1 0 4 0z"/>
    </svg>
  ),
  hum: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
    </svg>
  ),
};

const META = {
  gas:  { name: <>Gas <small>(MQ-135)</small></>, sub: 'Particulate / Gas Level', unit: 'ppm',  ic: 'gas' },
  temp: { name: 'Temperature',                    sub: 'Suhu Udara',               unit: '°C',   ic: 'temp' },
  hum:  { name: 'Humidity',                       sub: 'Kelembaban Udara',          unit: '%',    ic: 'hum' },
};

export default function MetricCard({ type, data, history }) {
  const svgRef = useRef(null);
  const meta   = META[type];

  useEffect(() => {
    if (!svgRef.current || !history.length) return;
    if (type === 'gas') {
      drawGasBars(svgRef.current, history);
    } else if (type === 'temp') {
      drawWave(svgRef.current, history.map(h => h.temp), cssVar('--unhealthy'));
    } else {
      drawWave(svgRef.current, history.map(h => h.hum), '#2d78d2');
    }
  }, [history, type]);

  const ok = data && !data.error && !data.waiting;

  let value     = '--';
  let chipLabel = '--';
  let chipClass = '';

  if (ok) {
    if (type === 'gas')  { value = Math.round(data.gas_ppm);          chipLabel = data.category; chipClass = data.aqi > 100 ? 'neutral' : 'ok'; }
    if (type === 'temp') { value = data.temperature.toFixed(1);       const [l,c] = tempChip(data.temperature);  chipLabel = l; chipClass = c; }
    if (type === 'hum')  { value = data.humidity.toFixed(1);          const [l,c] = humChip(data.humidity);      chipLabel = l; chipClass = c; }
  }

  const svgClass = type === 'gas' ? 'm-bars' : 'm-wave';
  const svgId    = type === 'gas' ? 'gasBars' : type === 'temp' ? 'tempWave' : 'humWave';

  return (
    <div className="card metric">
      <div className="m-head">
        <div className={`m-ic ${meta.ic}`}>{ICONS[type]}</div>
        <div className="m-titles">
          <div className="m-name">{meta.name}</div>
          <div className="m-sub">{meta.sub}</div>
        </div>
      </div>
      <div className="m-value">
        <span id={`${type}V`}>{value}</span>
        <small>{meta.unit}</small>
      </div>
      <span className={`chip ${chipClass}`} id={`${type}Chip`}>{chipLabel}</span>
      <svg className={svgClass} id={svgId} ref={svgRef} viewBox="0 0 200 50" preserveAspectRatio="none"></svg>
    </div>
  );
}
