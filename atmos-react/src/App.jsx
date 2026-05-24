import { useEffect } from 'react';
import { useAtmos }    from './hooks/useAtmos';
import { catOf, setAccent } from './utils/aqi';
import Sidebar     from './components/Sidebar';
import TopBar      from './components/TopBar';
import AqiCard     from './components/AqiCard';
import MetricCard  from './components/MetricCard';
import ChartCard   from './components/ChartCard';
import GaugeCard   from './components/GaugeCard';
import StatusCard  from './components/StatusCard';
import InsightPanel from './components/InsightPanel';

export default function App() {
  const { mode, data, history, alertCount, switchMode } = useAtmos();

  const ok  = data && !data.error && !data.waiting;
  const cat = ok ? catOf(data.aqi) : null;

  // Update CSS accent variable based on current AQI category
  useEffect(() => {
    if (cat) setAccent(cat);
  }, [cat?.name]);

  // Apply offline body class
  useEffect(() => {
    document.body.classList.toggle('is-offline', data?.online === false);
  }, [data?.online]);

  return (
    <div className="app">
      <Sidebar alertCount={alertCount} data={data} />

      <main className="main">
        <TopBar mode={mode} switchMode={switchMode} alertCount={alertCount} />

        <section className="metrics">
          <AqiCard    data={data} history={history} />
          <MetricCard type="gas"  data={data} history={history} />
          <MetricCard type="temp" data={data} history={history} />
          <MetricCard type="hum"  data={data} history={history} />
        </section>

        <section className="mid">
          <ChartCard history={history} />
          <GaugeCard data={data} />
        </section>

        <section className="lower">
          <StatusCard  cat={cat} />
          <InsightPanel data={data} cat={cat} />
        </section>
      </main>
    </div>
  );
}
