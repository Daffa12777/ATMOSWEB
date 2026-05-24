import { useEffect, useRef } from 'react';
import { drawChart } from '../utils/charts';

export default function ChartCard({ history }) {
  const svgRef = useRef(null);

  useEffect(() => {
    drawChart(svgRef.current, history);
  }, [history]);

  return (
    <div className="card chart-card">
      <div className="chart-head">
        <h3>
          <span className="dotmark"></span>
          Air Quality Index Trend <small>(Real-time)</small>
        </h3>
        <div className="ranges">
          <button className="on">Live</button>
          <button>1H</button>
          <button>6H</button>
          <button>24H</button>
          <button>7D</button>
        </div>
      </div>
      <div className="chart-box">
        <svg id="chart" ref={svgRef} viewBox="0 0 820 280" preserveAspectRatio="none"></svg>
      </div>
    </div>
  );
}
