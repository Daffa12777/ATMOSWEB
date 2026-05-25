import { NODES } from '../config';
import { ppmToAqi, catOf, cssVar } from '../utils/aqi';

// Halaman Devices: info perangkat utama + titik sensor kampus
export default function DevicesPage({ data }) {
  const online  = data ? data.online !== false : true;
  const baseGas = data && data.gas_ppm ? data.gas_ppm : 480;

  return (
    <>
      <div className="card">
        <h3><span className="dotmark"></span>Perangkat Utama</h3>
        <div className="stat-grid">
          <div className="stat"><div className="k">ID Perangkat</div><div className="v" style={{ fontSize: 22 }}>ATMOS-001</div></div>
          <div className="stat"><div className="k">Status</div><div className="v" style={{ fontSize: 22, color: online ? cssVar('--good') : '#ff6b6b' }}>{online ? 'Online' : 'Offline'}</div></div>
          <div className="stat"><div className="k">Sumber Data</div><div className="v" style={{ fontSize: 20 }}>{data?.src || '—'}</div></div>
          <div className="stat"><div className="k">Lokasi</div><div className="v" style={{ fontSize: 20 }}>Lab IoT Kampus</div></div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <h3><span className="dotmark"></span>Titik Sensor Kampus</h3>
        <div className="node-grid">
          {NODES.map(n => {
            const aqi = ppmToAqi(baseGas * n.off);
            const c   = catOf(aqi);
            return (
              <div className="node" key={n.nm}>
                <div className="nm">{n.nm}</div>
                <div className="nv" style={{ color: cssVar(c.varc) }}>{aqi}</div>
                <div style={{ fontSize: 12.5, color: 'var(--ink-soft)', fontWeight: 600, marginTop: 4 }}>{c.name}</div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}