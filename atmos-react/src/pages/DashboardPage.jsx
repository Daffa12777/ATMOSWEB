import AqiCard      from '../components/AqiCard';
import MetricCard   from '../components/MetricCard';
import ChartCard    from '../components/ChartCard';
import GaugeCard    from '../components/GaugeCard';
import StatusCard   from '../components/StatusCard';
import InsightPanel from '../components/InsightPanel';

// Halaman Dashboard = isi dashboard lama (metrik, grafik, status, insight)
export default function DashboardPage({ data, history, cat }) {
  return (
    <>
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
    </>
  );
}