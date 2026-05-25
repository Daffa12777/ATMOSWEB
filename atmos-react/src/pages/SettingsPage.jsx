import { API_URL, REFRESH_MS, MAX_HISTORY } from '../config';

// Halaman Settings: konfigurasi & info dashboard
export default function SettingsPage({ mode, switchMode }) {
  return (
    <div className="card">
      <h3><span className="dotmark"></span>Pengaturan</h3>

      <div style={{ marginTop: 8 }}>
        <div className="set-row">
          <div>
            <div className="sk">Mode Data</div>
            <div className="sd">Demo memakai simulasi; Live membaca dari API ML.</div>
          </div>
          <div className="mode-switch">
            <button className={mode === 'demo' ? 'on' : ''} onClick={() => switchMode('demo')}>Demo</button>
            <button className={mode === 'live' ? 'on' : ''} onClick={() => switchMode('live')}>
              <span className="live-dot"></span>Live
            </button>
          </div>
        </div>

        <div className="set-row">
          <div>
            <div className="sk">Alamat API ML</div>
            <div className="sd">Ubah di file <code>src/config.js</code> lalu simpan (server reload otomatis).</div>
          </div>
          <code>{API_URL}</code>
        </div>

        <div className="set-row">
          <div>
            <div className="sk">Interval Pembaruan</div>
            <div className="sd">Seberapa sering data diperbarui.</div>
          </div>
          <code>{REFRESH_MS} ms</code>
        </div>

        <div className="set-row">
          <div>
            <div className="sk">Titik Riwayat Maksimum</div>
            <div className="sd">Jumlah sampel yang ditampilkan di grafik tren.</div>
          </div>
          <code>{MAX_HISTORY}</code>
        </div>
      </div>
    </div>
  );
}