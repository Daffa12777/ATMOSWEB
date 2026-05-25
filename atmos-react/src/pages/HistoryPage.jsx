import { catOf, cssVar, hexWash } from '../utils/aqi';

// Halaman History: ringkasan + tabel seluruh riwayat pembacaan
export default function HistoryPage({ history }) {
  const rows = [...history].reverse();
  const aqis = history.map(h => h.aqi);
  const avg  = aqis.length ? Math.round(aqis.reduce((a, b) => a + b, 0) / aqis.length) : 0;
  const max  = aqis.length ? Math.max(...aqis) : 0;
  const min  = aqis.length ? Math.min(...aqis) : 0;

  return (
    <>
      <div className="stat-grid" style={{ marginBottom: 18 }}>
        <div className="card stat"><div className="k">Total Sampel</div><div className="v">{history.length}</div></div>
        <div className="card stat"><div className="k">AQI Rata-rata</div><div className="v">{avg}</div></div>
        <div className="card stat"><div className="k">AQI Tertinggi</div><div className="v">{max}</div></div>
        <div className="card stat"><div className="k">AQI Terendah</div><div className="v">{min}</div></div>
      </div>

      <div className="card">
        <h3><span className="dotmark"></span>Riwayat Pembacaan</h3>
        {rows.length ? (
          <div className="table-wrap" style={{ marginTop: 12 }}>
            <table className="atmos">
              <thead>
                <tr><th>#</th><th>AQI</th><th>Gas (ppm)</th><th>Suhu (°C)</th><th>Kelembaban (%)</th><th>Status</th></tr>
              </thead>
              <tbody>
                {rows.map((h, i) => {
                  const c = catOf(h.aqi);
                  return (
                    <tr key={i}>
                      <td>{rows.length - i}</td>
                      <td>{h.aqi}</td>
                      <td>{Math.round(h.gas)}</td>
                      <td>{h.temp.toFixed(1)}</td>
                      <td>{h.hum.toFixed(1)}</td>
                      <td><span className="pill" style={{ background: hexWash(cssVar(c.varc), 0.16), color: cssVar(c.varc) }}>{c.name}</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : <p className="empty">Belum ada riwayat. Biarkan dashboard berjalan beberapa saat.</p>}
      </div>
    </>
  );
}