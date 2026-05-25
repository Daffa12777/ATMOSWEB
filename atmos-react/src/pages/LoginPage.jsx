// src/pages/LoginPage.jsx
import { useState, useEffect } from 'react';

const KEYFRAMES = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes float1 {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50%       { transform: translateY(-18px) rotate(8deg); }
  }
  @keyframes float2 {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50%       { transform: translateY(-24px) rotate(-6deg); }
  }
  @keyframes float3 {
    0%, 100% { transform: translateY(0px) scale(1); }
    50%       { transform: translateY(-12px) scale(1.08); }
  }
  @keyframes pulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(255,255,255,0.25); }
    50%       { box-shadow: 0 0 0 12px rgba(255,255,255,0); }
  }
  @keyframes shimmer {
    0%   { background-position: -400px 0; }
    100% { background-position: 400px 0; }
  }
  @keyframes rotateSlow {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes gradientShift {
    0%   { background-position: 0% 50%; }
    50%  { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  @keyframes particleDrift {
    0%   { transform: translateY(100vh) translateX(0px); opacity: 0; }
    10%  { opacity: 0.6; }
    90%  { opacity: 0.3; }
    100% { transform: translateY(-100px) translateX(30px); opacity: 0; }
  }
  @keyframes drawLine {
    from { stroke-dashoffset: 300; }
    to   { stroke-dashoffset: 0; }
  }
  @keyframes ripple {
    0%   { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(200,18,30,0.4); }
    70%  { transform: scale(1);    box-shadow: 0 0 0 10px rgba(200,18,30,0); }
    100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(200,18,30,0); }
  }
  @keyframes slideRight {
    from { opacity: 0; transform: translateX(-20px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  .login-input:focus {
    border-color: #c8121e !important;
    box-shadow: 0 0 0 3px rgba(200,18,30,0.1) !important;
  }
  .login-input:hover {
    border-color: #d4a0a0 !important;
  }
  .btn-masuk:hover {
    background: #a80f18 !important;
    transform: translateY(-1px);
    box-shadow: 0 8px 24px rgba(200,18,30,0.35) !important;
  }
  .btn-masuk:active {
    transform: translateY(0px);
  }
  .menu-link:hover {
    color: #c8121e !important;
  }
  .feat-row-item {
    animation: slideRight 0.6s ease both;
  }
`;

function Particle({ style }) {
  return (
    <div style={{
      position: 'absolute',
      width: 6, height: 6,
      borderRadius: '50%',
      background: 'rgba(255,255,255,0.5)',
      ...style,
    }} />
  );
}

export default function LoginPage({ onLogin }) {
  const [showPass, setShowPass]       = useState(false);
  const [kodeAsisten, setKodeAsisten] = useState('');
  const [password, setPassword]       = useState('');
  const [remember, setRemember]       = useState(true);
  const [focused, setFocused]         = useState('');

  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = KEYFRAMES;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    onLogin();
  }

  const particles = [
    { top:'15%', left:'8%',  animationDuration:'6s',  animationDelay:'0s',   width:5,  height:5  },
    { top:'35%', left:'18%', animationDuration:'8s',  animationDelay:'1s',   width:4,  height:4  },
    { top:'60%', left:'5%',  animationDuration:'7s',  animationDelay:'2s',   width:6,  height:6  },
    { top:'75%', left:'22%', animationDuration:'9s',  animationDelay:'0.5s', width:3,  height:3  },
    { top:'20%', left:'30%', animationDuration:'5s',  animationDelay:'3s',   width:4,  height:4  },
    { top:'85%', left:'12%', animationDuration:'10s', animationDelay:'1.5s', width:5,  height:5  },
    { top:'50%', left:'28%', animationDuration:'7s',  animationDelay:'4s',   width:3,  height:3  },
  ];

  return (
    <div style={{
      display: 'flex', minHeight: '100vh',
      fontFamily: "'Plus Jakarta Sans', 'Segoe UI', sans-serif",
    }}>

      {/* ──────────── KIRI ──────────── */}
      <div style={{
        flex: '0 0 44%',
        background: 'linear-gradient(160deg, #b50f1a 0%, #8b0c14 40%, #6b0910 100%)',
        backgroundSize: '200% 200%',
        animation: 'gradientShift 8s ease infinite',
        position: 'relative', overflow: 'hidden',
        padding: '40px 36px', display: 'flex',
        flexDirection: 'column', color: '#fff',
      }}>

        {/* Partikel mengambang */}
        {particles.map((p, i) => (
          <div key={i} style={{
            position: 'absolute',
            top: p.top, left: p.left,
            width: p.width, height: p.height,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.4)',
            animation: `particleDrift ${p.animationDuration} ${p.animationDelay} infinite linear`,
          }} />
        ))}

        {/* Lingkaran dekoratif */}
        <div style={{
          position: 'absolute', top: -80, right: -80,
          width: 260, height: 260, borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.08)',
          animation: 'rotateSlow 30s linear infinite',
        }} />
        <div style={{
          position: 'absolute', top: -40, right: -40,
          width: 160, height: 160, borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.12)',
        }} />
        <div style={{
          position: 'absolute', bottom: -60, left: -60,
          width: 220, height: 220, borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.07)',
          animation: 'rotateSlow 20s linear infinite reverse',
        }} />

        {/* Grid pattern */}
        <svg style={{ position:'absolute', inset:0, width:'100%', height:'100%', opacity:0.04 }}>
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Silhouette kota */}
        <svg style={{ position:'absolute', bottom:0, left:0, right:0, opacity:0.08 }}
          viewBox="0 0 400 160" fill="none" preserveAspectRatio="xMidYMax meet">
          <rect x="0"   y="100" width="40"  height="60"  fill="white"/>
          <rect x="5"   y="75"  width="30"  height="28"  fill="white"/>
          <rect x="45"  y="110" width="30"  height="50"  fill="white"/>
          <rect x="80"  y="80"  width="45"  height="80"  fill="white"/>
          <rect x="85"  y="55"  width="35"  height="28"  fill="white"/>
          <rect x="130" y="95"  width="35"  height="65"  fill="white"/>
          <rect x="170" y="60"  width="50"  height="100" fill="white"/>
          <rect x="175" y="40"  width="40"  height="22"  fill="white"/>
          <rect x="225" y="85"  width="38"  height="75"  fill="white"/>
          <rect x="268" y="75"  width="32"  height="85"  fill="white"/>
          <rect x="305" y="90"  width="45"  height="70"  fill="white"/>
          <rect x="355" y="105" width="45"  height="55"  fill="white"/>
          <rect x="0"   y="152" width="400" height="8"   fill="white"/>
        </svg>

        {/* Brand */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12,
          position: 'relative', zIndex: 2,
          animation: 'fadeUp 0.7s ease both',
        }}>
          <div style={{
            width: 46, height: 46,
            background: 'rgba(255,255,255,0.15)',
            backdropFilter: 'blur(8px)',
            borderRadius: 14, display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            border: '1px solid rgba(255,255,255,0.2)',
            animation: 'pulse 3s ease infinite',
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
              stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/>
              <path d="M2 21c0-3 1.85-5.36 5.08-6"/>
            </svg>
          </div>
          <div>
            <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: '0.06em', lineHeight: 1 }}>ATMOS</div>
            <div style={{ fontSize: 11, opacity: 0.7, fontWeight: 500, marginTop: 2 }}>Breathe Better, Live Better.</div>
          </div>
        </div>

        {/* Headline */}
        <div style={{ position:'relative', zIndex:2, marginTop:40, animation:'fadeUp 0.7s 0.15s ease both'}}>
          <div style={{
            display: 'inline-block', fontSize: 10, fontWeight: 700,
            letterSpacing: '0.15em', textTransform: 'uppercase',
            background: 'rgba(255,255,255,0.15)', borderRadius: 20,
            padding: '4px 12px', marginBottom: 16, opacity: 0.9,
          }}>IoT Air Quality Monitor</div>
          <h2 style={{ fontSize: 28, fontWeight: 800, lineHeight: 1.25, margin: '0 0 14px', letterSpacing: '-0.01em' }}>
            Pantau Kualitas Udara,<br />Jaga Kesehatan Anda
          </h2>
          <p style={{ fontSize: 13.5, opacity: 0.75, lineHeight: 1.7, margin: 0, maxWidth: 260, fontWeight: 400 }}>
            Sistem monitoring kualitas udara berbasis IoT secara real-time
            yang membantu Anda hidup lebih sehat setiap hari.
          </p>
        </div>

        {/* Fitur */}
        <div style={{ position:'relative', zIndex:2, marginTop:32, display:'flex', flexDirection:'column', gap:16 }}>
          {[
            {
              delay: '0.3s',
              icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                </svg>
              ),
              title: 'Data Real-time',
              sub: 'Pantau kualitas udara secara langsung',
            },
            {
              delay: '0.4s',
              icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                  <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                </svg>
              ),
              title: 'Notifikasi Cerdas',
              sub: 'Peringatan otomatis saat udara memburuk',
            },
            {
              delay: '0.5s',
              icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <path d="M3 9h18M9 21V9"/>
                </svg>
              ),
              title: 'Laporan & Riwayat',
              sub: 'Analisis tren dan data historis udara',
            },
          ].map(f => (
            <div key={f.title} className="feat-row-item" style={{
              display: 'flex', alignItems: 'center', gap: 14,
              animation: `slideRight 0.6s ${f.delay} ease both`,
            }}>
              <div style={{
                width: 40, height: 40,
                background: 'rgba(255,255,255,0.12)',
                border: '1px solid rgba(255,255,255,0.18)',
                borderRadius: 12, display: 'flex', alignItems: 'center',
                justifyContent: 'center', flexShrink: 0,
                backdropFilter: 'blur(4px)',
                animation: 'float3 4s ease-in-out infinite',
                animationDelay: f.delay,
              }}>{f.icon}</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.2 }}>{f.title}</div>
                <div style={{ fontSize: 12, opacity: 0.65, marginTop: 2, fontWeight: 400 }}>{f.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Device illustration */}
        <div style={{
          position: 'relative', zIndex: 2, marginTop: 'auto',
          animation: 'float2 6s ease-in-out infinite',
        }}>
          <svg viewBox="0 0 220 130" width="220" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="20" width="180" height="95" rx="12"
              fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.25)" strokeWidth="1"/>
            <rect x="34" y="34" width="152" height="60" rx="6" fill="rgba(0,0,0,0.25)"/>
            <rect x="46" y="44" width="48" height="22" rx="4" fill="rgba(255,255,255,0.12)"/>
            <rect x="46" y="70" width="22" height="16" rx="3" fill="rgba(255,255,255,0.08)"/>
            <rect x="72" y="70" width="22" height="16" rx="3" fill="rgba(255,255,255,0.08)"/>
            <circle cx="152" cy="56" r="16" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5"/>
            <circle cx="152" cy="56" r="8"  fill="rgba(255,255,255,0.12)"/>
            <circle cx="152" cy="56" r="3"  fill="rgba(255,255,255,0.4)"/>
            <circle cx="174" cy="74" r="9"  fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.25)" strokeWidth="1"/>
            <line x1="100" y1="44" x2="128" y2="44" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="3 3"/>
            <line x1="100" y1="52" x2="120" y2="52" stroke="rgba(255,255,255,0.15)" strokeWidth="1" strokeDasharray="3 3"/>
            <ellipse cx="110" cy="120" rx="80" ry="7" fill="rgba(0,0,0,0.2)"/>
          </svg>
        </div>
      </div>

      {/* ──────────── KANAN ──────────── */}
      <div style={{
        flex: 1, background: '#faf8f8',
        display: 'flex', flexDirection: 'column',
        animation: 'fadeIn 0.6s ease both',
      }}>
        {/* Header */}
        <div style={{ display:'flex', justifyContent:'flex-end', padding:'20px 28px 0' }}>
          <button style={{
            display: 'flex', alignItems: 'center', gap: 7,
            border: '1px solid #ecdcdc', background: 'transparent',
            borderRadius: 10, padding: '8px 14px', fontSize: 13,
            color: '#666', cursor: 'pointer', fontFamily: 'inherit',
            fontWeight: 600, transition: 'all 0.2s',
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <line x1="2" y1="12" x2="22" y2="12"/>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            </svg>
            Bahasa Indonesia
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </button>
        </div>

        {/* Form wrapper */}
        <div style={{
          flex: 1, display: 'flex', alignItems: 'center',
          justifyContent: 'center', padding: '20px 40px 28px',
        }}>
          <div style={{ width: '100%', maxWidth: 390, animation: 'fadeUp 0.7s 0.2s ease both' }}>

            {/* Logo */}
            <div style={{ textAlign: 'center', marginBottom: 28 }}>
              <div style={{
                width: 60, height: 60,
                background: 'linear-gradient(145deg, #c8121e, #8b0c14)',
                borderRadius: 18, display: 'inline-flex',
                alignItems: 'center', justifyContent: 'center',
                marginBottom: 14,
                boxShadow: '0 8px 24px rgba(200,18,30,0.3)',
                animation: 'float1 5s ease-in-out infinite',
              }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
                  stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/>
                  <path d="M2 21c0-3 1.85-5.36 5.08-6"/>
                </svg>
              </div>
              <div style={{ fontSize: 26, fontWeight: 800, color: '#8b0c14', letterSpacing: '0.06em', lineHeight: 1 }}>
                ATMOS
              </div>
              <div style={{ fontSize: 12.5, color: '#aaa', fontWeight: 500, marginTop: 4, letterSpacing: '0.02em' }}>
                IoT Air Quality Monitor
              </div>
            </div>

            {/* Judul */}
            <div style={{ marginBottom: 26 }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: '#111', margin: '0 0 5px', textAlign: 'center' }}>
                Selamat datang kembali
              </h3>
              <p style={{ fontSize: 13.5, color: '#999', margin: 0, textAlign: 'center', lineHeight: 1.5 }}>
                Masuk untuk melanjutkan ke dashboard Anda
              </p>
            </div>

            <form onSubmit={handleSubmit}>

              {/* Kode Asisten */}
              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#333', display: 'block', marginBottom: 7 }}>
                  Kode Asisten
                </label>
                <div style={{ position: 'relative' }}>
                  <span style={{
                    position: 'absolute', left: 14, top: '50%',
                    transform: 'translateY(-50%)', color: focused === 'kode' ? '#c8121e' : '#ccc',
                    transition: 'color 0.2s',
                  }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="7" width="20" height="14" rx="2"/>
                      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
                      <line x1="12" y1="12" x2="12" y2="16"/>
                      <circle cx="12" cy="12" r="1"/>
                    </svg>
                  </span>
                  <input
                    className="login-input"
                    type="text"
                    value={kodeAsisten}
                    onChange={e => setKodeAsisten(e.target.value)}
                    onFocus={() => setFocused('kode')}
                    onBlur={() => setFocused('')}
                    placeholder="Masukkan kode asisten Anda"
                    style={{
                      width: '100%', padding: '12px 14px 12px 42px',
                      border: `1.5px solid ${focused === 'kode' ? '#c8121e' : '#ecdcdc'}`,
                      borderRadius: 12, fontSize: 14, background: '#fff',
                      color: '#111', fontFamily: 'inherit', outline: 'none',
                      boxSizing: 'border-box', transition: 'all 0.2s',
                      boxShadow: focused === 'kode' ? '0 0 0 3px rgba(200,18,30,0.08)' : 'none',
                    }}
                  />
                </div>
              </div>

              {/* Password */}
              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#333', display: 'block', marginBottom: 7 }}>
                  Password
                </label>
                <div style={{ position: 'relative' }}>
                  <span style={{
                    position: 'absolute', left: 14, top: '50%',
                    transform: 'translateY(-50%)', color: focused === 'pass' ? '#c8121e' : '#ccc',
                    transition: 'color 0.2s',
                  }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                    </svg>
                  </span>
                  <input
                    className="login-input"
                    type={showPass ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    onFocus={() => setFocused('pass')}
                    onBlur={() => setFocused('')}
                    placeholder="Masukkan password Anda"
                    style={{
                      width: '100%', padding: '12px 44px 12px 42px',
                      border: `1.5px solid ${focused === 'pass' ? '#c8121e' : '#ecdcdc'}`,
                      borderRadius: 12, fontSize: 14, background: '#fff',
                      color: '#111', fontFamily: 'inherit', outline: 'none',
                      boxSizing: 'border-box', transition: 'all 0.2s',
                      boxShadow: focused === 'pass' ? '0 0 0 3px rgba(200,18,30,0.08)' : 'none',
                    }}
                  />
                  <span onClick={() => setShowPass(s => !s)} style={{
                    position: 'absolute', right: 14, top: '50%',
                    transform: 'translateY(-50%)', color: '#bbb',
                    cursor: 'pointer', transition: 'color 0.2s', lineHeight: 0,
                  }}>
                    {showPass ? (
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                        <line x1="1" y1="1" x2="23" y2="23"/>
                      </svg>
                    ) : (
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                    )}
                  </span>
                </div>
              </div>

              {/* Ingat saya + Lupa password */}
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:24 }}>
                <label style={{ display:'flex', alignItems:'center', gap:8, fontSize:13, color:'#555', cursor:'pointer' }}>
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={e => setRemember(e.target.checked)}
                    style={{ width:15, height:15, accentColor:'#c8121e', cursor:'pointer' }}
                  />
                  Ingat saya
                </label>
                <a href="#" style={{ fontSize:13, color:'#c8121e', fontWeight:600, textDecoration:'none' }}
                  className="menu-link">
                  Lupa password?
                </a>
              </div>

              {/* Tombol Masuk */}
              <button
                type="submit"
                className="btn-masuk"
                style={{
                  width: '100%', padding: '13px',
                  background: 'linear-gradient(135deg, #c8121e, #a00e18)',
                  color: '#fff', border: 'none', borderRadius: 12,
                  fontSize: 15, fontWeight: 700, cursor: 'pointer',
                  fontFamily: 'inherit', transition: 'all 0.25s',
                  boxShadow: '0 4px 16px rgba(200,18,30,0.25)',
                  letterSpacing: '0.02em',
                }}>
                Masuk
              </button>
            </form>

            {/* Garis pemisah */}
            <div style={{ display:'flex', alignItems:'center', gap:12, margin:'22px 0 0' }}>
              <div style={{ flex:1, height:'1px', background:'#ecdcdc' }} />
            </div>

            {/* Daftar */}
            <div style={{ textAlign:'center', fontSize:13, color:'#999', marginTop:20 }}>
              Belum punya akun?{' '}
              <a href="#" className="menu-link" style={{ color:'#c8121e', fontWeight:700, textDecoration:'none' }}>
                Daftar sekarang
              </a>
            </div>
          </div>
        </div>

        <div style={{ textAlign:'center', padding:'0 0 18px', fontSize:12, color:'#ccc', letterSpacing:'0.02em' }}>
          © 2025 ATMOS. All rights reserved.
        </div>
      </div>
    </div>
  );
}