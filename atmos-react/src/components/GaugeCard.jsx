import { useEffect, useRef } from 'react';
import { drawGauge } from '../utils/charts';

export default function GaugeCard({ data }) {
  const svgRef = useRef(null);

  const ok       = data && !data.error && !data.waiting;
  const aqi      = ok ? data.aqi      : 0;
  const category = ok ? data.category : '--';
  const desc     = data?.error   ? `API tidak terhubung. Pastikan server ML berjalan.`
                 : data?.waiting ? `API aktif, menunggu data pertama dari sensor / ESP32…`
                 : ok            ? (data.desc || '')
                 : 'Memuat data…';

  useEffect(() => {
    if (ok) drawGauge(svgRef.current, aqi);
  }, [aqi, ok]);

  return (
    <div className="card gauge-card">
      <h3><span className="dotmark"></span>AQI Gauge</h3>
      <div className="gauge-wrap">
        <svg className="gauge" id="gauge" ref={svgRef} viewBox="0 0 240 150"></svg>
        <div className="gauge-center">
          <div className="gauge-num" id="gaugeNum">{ok ? aqi : '--'}</div>
          <div className="gauge-cat" id="gaugeCat">{category}</div>
        </div>
      </div>
      <p className="gauge-desc" id="gaugeDesc">{desc}</p>
    </div>
  );
}
