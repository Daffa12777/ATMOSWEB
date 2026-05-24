import { useEffect, useRef } from 'react';
import { drawAqiSpark } from '../utils/charts';

const EMOJI = {
  'Good': '😀', 'Moderate': '😐', 'Unhealthy': '😕',
  'Very Unhealthy': '😟', 'Hazardous': '😵',
};

export default function AqiCard({ data, history }) {
  const sparkRef = useRef(null);

  useEffect(() => {
    drawAqiSpark(sparkRef.current, history);
  }, [history]);

  const aqi      = data && !data.error && !data.waiting ? data.aqi      : '--';
  const category = data && !data.error && !data.waiting ? data.category : '--';
  const emoji    = EMOJI[category] || '🙂';

  return (
    <div className="card aqi-card" id="aqiCard">
      <div className="aqi-head">
        <div>
          <div className="aqi-title">AQI</div>
          <div className="aqi-sub">Air Quality Index</div>
        </div>
        <span className="aqi-leaf">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/>
            <path d="M2 21c0-3 1.85-5.36 5.08-6"/>
          </svg>
        </span>
      </div>
      <div className="aqi-value" id="aqiNum">{aqi}</div>
      <div className="aqi-status">
        <span id="aqiEmoji">{emoji}</span>{' '}
        <span id="aqiCat">{category}</span>
      </div>
      <svg className="aqi-spark" id="aqiSpark" ref={sparkRef} viewBox="0 0 240 60" preserveAspectRatio="none"></svg>
    </div>
  );
}
