import { INSIGHTS } from '../config';

export default function InsightPanel({ data, cat }) {
  const ok      = data && !data.error && !data.waiting;
  const ins     = (ok && INSIGHTS[data.category]) || INSIGHTS['Good'];
  const updated = ok ? (data.timestamp ? new Date(data.timestamp) : new Date()).toLocaleTimeString('id-ID') : '--:--:--';

  return (
    <div className="insight-col">
      {/* Insight banner */}
      <div className="card insight">
        <h3 className="insight-h">
          <span className="leaf-i">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/>
            </svg>
          </span>
          Environmental Insight
        </h3>
        <div className="insight-banner">
          <div className="insight-title" id="insightTitle">{ins.title}</div>
          <div className="insight-text"  id="insightText">{ins.text}</div>
        </div>
      </div>

      {/* Meta row */}
      <div className="meta-row">
        <div className="card meta">
          <span className="meta-ic">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </span>
          <div>
            <div className="meta-k">Update Terakhir</div>
            <div className="meta-v" id="lastUpdate">{updated}</div>
          </div>
        </div>

        <div className="card meta">
          <span className="meta-ic">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
          </span>
          <div>
            <div className="meta-k">Lokasi</div>
            <div className="meta-v">Lab IoT Kampus</div>
          </div>
        </div>

        <div className="card meta">
          <span className="meta-ic">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/>
              <line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
            </svg>
          </span>
          <div>
            <div className="meta-k">Perangkat</div>
            <div className="meta-v">ATMOS-001</div>
          </div>
        </div>
      </div>
    </div>
  );
}
