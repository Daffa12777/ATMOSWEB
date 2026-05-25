import { catOf, cssVar, hexWash } from '../utils/aqi';

// Halaman Alerts: daftar anomali yang terdeteksi
export default function AlertsPage({ alerts, alertCount }) {
  return (
    <div className="card">
      <h3>
        <span className="dotmark"></span>Peringatan Anomali{' '}
        <small style={{ color: 'var(--ink-faint)', fontWeight: 600, fontSize: 13 }}>({alertCount} total)</small>
      </h3>

      {alerts && alerts.length ? (
        <div className="table-wrap" style={{ marginTop: 12 }}>
          <table className="atmos">
            <thead>
              <tr><th>Waktu</th><th>AQI</th><th>Gas (ppm)</th><th>Kategori</th></tr>
            </thead>
            <tbody>
              {alerts.map((a, i) => {
                const c = catOf(a.aqi);
                return (
                  <tr key={i}>
                    <td>{a.time.toLocaleTimeString('id-ID')}</td>
                    <td>{a.aqi}</td>
                    <td>{Math.round(a.gas)}</td>
                    <td><span className="pill" style={{ background: hexWash(cssVar(c.varc), 0.16), color: cssVar(c.varc) }}>{a.category}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : <p className="empty">Belum ada anomali terdeteksi. 🎉</p>}
    </div>
  );
}