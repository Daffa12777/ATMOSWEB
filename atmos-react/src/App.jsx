import { useEffect, useState } from 'react';
import { useAtmos }    from './hooks/useAtmos';
import { catOf, setAccent } from './utils/aqi';
import Sidebar      from './components/Sidebar';
import TopBar       from './components/TopBar';
import DashboardPage from './pages/DashboardPage';
import RealtimePage  from './pages/RealtimePage';
import HistoryPage   from './pages/HistoryPage';
import AlertsPage    from './pages/AlertsPage';
import DevicesPage   from './pages/DevicesPage';
import ReportsPage   from './pages/ReportsPage';
import SettingsPage  from './pages/SettingsPage';
import LoginPage from './pages/LoginPage';

export default function App() {
  const { mode, data, history, alertCount, alerts, switchMode } = useAtmos();
  const [page, setPage] = useState('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(false); // ✅ sudah ada

  const ok  = data && !data.error && !data.waiting;
  const cat = ok ? catOf(data.aqi) : null;

  useEffect(() => {
    if (cat) setAccent(cat);
  }, [cat?.name]);

  useEffect(() => {
    document.body.classList.toggle('is-offline', data?.online === false);
  }, [data?.online]);

  // ✅ TAMBAH INI — kalau belum login, tampilkan LoginPage
  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  function renderPage() {
    switch (page) {
      case 'realtime': return <RealtimePage data={data} history={history} mode={mode} />;
      case 'history':  return <HistoryPage history={history} />;
      case 'alerts':   return <AlertsPage alerts={alerts} alertCount={alertCount} />;
      case 'devices':  return <DevicesPage data={data} />;
      case 'reports':  return <ReportsPage history={history} />;
      case 'settings': return <SettingsPage mode={mode} switchMode={switchMode} />;
      case 'dashboard':
      default:         return <DashboardPage data={data} history={history} cat={cat} />;
    }
  }

  return (
    <div className="app">
      <Sidebar page={page} setPage={setPage} alertCount={alertCount} data={data} />
      <main className="main">
        <TopBar mode={mode} switchMode={switchMode} alertCount={alertCount} page={page} />
        {renderPage()}
      </main>
    </div>
  );
}