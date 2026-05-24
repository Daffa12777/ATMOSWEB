import { CATS } from '../config';
import { cssVar, hexWash } from '../utils/aqi';

const STATUS_EMOJI = {
  'Good': '😀', 'Moderate': '😐', 'Unhealthy': '😕',
  'Very Unhealthy': '😟', 'Hazardous': '😵',
};

export default function StatusCard({ cat }) {
  return (
    <div className="card status-card">
      <h3><span className="dotmark"></span>Air Quality Status</h3>
      <div className="status-list" id="statusList">
        {CATS.map(c => {
          const col    = cssVar(c.varc);
          const range  = c.max >= 9999 ? `(${c.min}+)` : `(${c.min} – ${c.max})`;
          const active = cat && c.name === cat.name;
          return (
            <div key={c.name} className={`srow${active ? ' is-current' : ''}`}>
              <span className="emoji" style={{ background: hexWash(col, 0.16) }}>{STATUS_EMOJI[c.name] || ''}</span>
              <span>
                <span className="s-name">{c.name}</span>
                <span className="s-range">{range}</span>
              </span>
              <span className="s-desc">{c.short}</span>
              <span className="s-dot" style={{ background: col }}></span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
