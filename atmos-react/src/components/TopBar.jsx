import { useState, useEffect } from 'react';

export default function TopBar({ mode, switchMode, alertCount }) {
  const [clock, setClock]   = useState('--:--:--');
  const [dateLbl, setDate]  = useState('--');

  useEffect(() => {
    function tick() {
      const t = new Date();
      setClock(t.toLocaleTimeString('id-ID'));
      setDate(t.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }));
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="topbar">
      <div className="greet">
        <h2>Hello, Mahasiswa! <span className="wave">👋</span></h2>
        <p>Here's your real-time air quality overview</p>
      </div>

      <div className="top-actions">
        {/* Mode toggle */}
        <div className="mode-switch">
          <button
            data-mode="demo"
            className={mode === 'demo' ? 'on' : ''}
            onClick={() => switchMode('demo')}
          >Demo</button>
          <button
            data-mode="live"
            className={mode === 'live' ? 'on' : ''}
            onClick={() => switchMode('live')}
          >
            <span className="live-dot"></span>Live
          </button>
        </div>

        {/* Wifi icon */}
        <span className="ti" id="wifi" title="Status koneksi">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.55a11 11 0 0 1 14.08 0"/>
            <path d="M1.42 9a16 16 0 0 1 21.16 0"/>
            <path d="M8.53 16.11a6 6 0 0 1 6.95 0"/>
            <line x1="12" y1="20" x2="12.01" y2="20"/>
          </svg>
        </span>

        {/* Bell */}
        <span className="ti bell">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
          {alertCount > 0 && <span className="badge">{alertCount}</span>}
        </span>

        {/* Date / clock */}
        <div className="datetime">
          <span>{dateLbl}</span>
          <b>{clock}</b>
        </div>
      </div>
    </header>
  );
}
