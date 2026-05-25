// Daftar menu sidebar. id dipakai untuk navigasi, label untuk teks.
const NAV = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'realtime',  label: 'Real-time Data' },
  { id: 'history',   label: 'History' },
  { id: 'alerts',    label: 'Alerts' },
  { id: 'devices',   label: 'Devices' },
  { id: 'reports',   label: 'Reports' },
  { id: 'settings',  label: 'Settings' },
];

// Ikon per menu (SVG inline).
const ICONS = {
  dashboard: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  realtime:  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  history:   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  alerts:    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
  devices:   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>,
  reports:   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>,
  settings:  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
};

export default function Sidebar({ page, setPage, alertCount, data }) {
  const online = data ? data.online !== false : true;

  return (
    <aside className="sidebar">
      {/* Brand */}
      <div className="brand">
        <div className="brand-logo">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/>
            <path d="M2 21c0-3 1.85-5.36 5.08-6"/>
          </svg>
        </div>
        <div className="brand-text">
          <h1>ATMOS</h1>
          <span>Breathe Better, Live Better.</span>
        </div>
      </div>

      {/* Nav: tombol yang mengganti halaman aktif */}
      <nav className="menu">
        {NAV.map(item => (
          <button
            key={item.id}
            type="button"
            className={`menu-item${page === item.id ? ' active' : ''}`}
            onClick={() => setPage(item.id)}
          >
            {ICONS[item.id]}
            {item.label}
            {item.id === 'alerts' && (
              <span className="badge">{alertCount > 0 ? alertCount : 0}</span>
            )}
          </button>
        ))}
      </nav>

      {/* Device card */}
      <div className="device-card">
        <div className="device-title">Device Status</div>
        <div className="device-id">ATMOS-001</div>
        <div className="device-online">
          <span className="od" style={online ? {} : { background: '#ff6b6b', boxShadow: '0 0 0 3px rgba(255,107,107,.25)' }}></span>
          <span>{online ? 'Online' : 'Offline'}</span>
        </div>
        <div className="device-img">
          <svg viewBox="0 0 120 96" fill="none">
            <rect x="22" y="20" width="76" height="62" rx="6" stroke="rgba(255,255,255,.5)" strokeWidth="2" fill="rgba(255,255,255,.06)"/>
            <rect x="40" y="34" width="40" height="20" rx="2" fill="rgba(0,0,0,.35)"/>
            <circle cx="42" cy="66" r="8" stroke="rgba(255,255,255,.45)" strokeWidth="2" fill="rgba(255,255,255,.08)"/>
            <rect x="62" y="60" width="16" height="14" rx="2" stroke="rgba(255,255,255,.45)" strokeWidth="2" fill="rgba(255,255,255,.08)"/>
            <ellipse cx="60" cy="88" rx="44" ry="5" fill="rgba(0,0,0,.25)"/>
          </svg>
        </div>
      </div>
    </aside>
  );
}