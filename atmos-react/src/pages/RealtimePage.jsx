import { catOf, cssVar, hexWash } from '../utils/aqi';

// Halaman Real-time: pembacaan saat ini secara detail + tabel sampel terbaru
export default function RealtimePage({ data, history, mode }) {
  const ok = data && !data.error && !data.waiting;
  const rows = [...history].slice(-15).reverse();

  return (
    <>
      <div className="card">
        <h3>
          <span className="dotmark"></span>Pembacaan Saat Ini{' '}
          <small style={{ color: 'var(--ink-faint)', fontWeight: 600, fontSize: 13 }}>
            ({mode === 'live' ? 'Live / API ML' : 'Demo / Simulasi'})
          </small>
        </h3>

        {ok ? (
          <div className="stat-grid">
            <div className="stat"><div className="k">AQI</div><div className="v">{data.aqi}</div></div>
            <div className="stat"><div className="k">Gas (ppm)</div><div className="v">{Math.round(data.gas_ppm)}</div></div>
            <div className="stat"><div className="k">Suhu (°C)</div><div className="v">{data.temperature.toFixed(1)}</div></div>
            <div className="stat"><div className="k">Kelembaban (%)</div><div className="v">{data.humidity.toFixed(1)}</div></div>
            <div className="stat"><div className="k">Status</div><div className="v" style={{ fontSize: 20, color: cssVar(catOf(data.aqi).varc) }}>{data.category}</div></div>
            <div className="stat"><div className="k">Anomali</div><div className="v" style={{ fontSize: 20 }}>{data.is_anomaly ? '⚠️ Ya' : '✓ Tidak'}</div></div>
          </div>
        ) : (
          <p className="empty">
            {data?.error
              ? 'API tidak terhubung. Jalankan server ML lalu pilih mode Live.'
              : 'Menunggu data pertama dari sensor…'}
          </p>
        )}
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <h3><span className="dotmark"></span>Sampel Terbaru</h3>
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
        ) : <p className="empty">Belum ada sampel.</p>}
      </div>
    </>
  );
}