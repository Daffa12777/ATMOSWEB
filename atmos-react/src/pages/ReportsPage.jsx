import { CATS } from '../config';
import { catOf, cssVar } from '../utils/aqi';

// Halaman Reports: ringkasan, distribusi kategori, dan ekspor CSV
export default function ReportsPage({ history }) {
  const aqis = history.map(h => h.aqi);
  const avg  = aqis.length ? Math.round(aqis.reduce((a, b) => a + b, 0) / aqis.length) : 0;
  const peak = aqis.length ? Math.max(...aqis) : 0;

  const dist = CATS.map(c => ({
    ...c,
    count: history.filter(h => catOf(h.aqi).name === c.name).length,
  }));

  function exportCsv() {
    const header = 'no,aqi,gas_ppm,temperature,humidity,category\n';
    const body = history
      .map((h, i) => `${i + 1},${h.aqi},${h.gas},${h.temp},${h.hum},${catOf(h.aqi).name}`)
      .join('\n');
    const blob = new Blob([header + body], { type: 'text/csv' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href = url;
    a.download = 'atmos-report.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <div className="card">
        <h3><span className="dotmark"></span>Ringkasan</h3>
        <div className="stat-grid">
          <div className="stat"><div className="k">Total Sampel</div><div className="v">{history.length}</div></div>
          <div className="stat"><div className="k">AQI Rata-rata</div><div className="v">{avg}</div></div>
          <div className="stat"><div className="k">AQI Puncak</div><div className="v">{peak}</div></div>
        </div>
        <button className="btn" style={{ marginTop: 16 }} onClick={exportCsv} disabled={!history.length}>
          ⬇ Unduh CSV
        </button>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <h3><span className="dotmark"></span>Distribusi Kategori</h3>
        <div className="table-wrap" style={{ marginTop: 12 }}>
          <table className="atmos">
            <thead>
              <tr><th>Kategori</th><th>Rentang</th><th>Jumlah</th><th>Persentase</th></tr>
            </thead>
            <tbody>
              {dist.map(d => {
                const pct = history.length ? Math.round((d.count / history.length) * 100) : 0;
                return (
                  <tr key={d.name}>
                    <td>
                      <span style={{ display: 'inline-block', width: 9, height: 9, borderRadius: '50%', background: cssVar(d.varc), marginRight: 8 }}></span>
                      {d.name}
                    </td>
                    <td>{d.max >= 9999 ? `${d.min}+` : `${d.min}–${d.max}`}</td>
                    <td>{d.count}</td>
                    <td>{pct}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}