import { useState, useEffect, useRef } from 'react';
import { MAX_HISTORY, REFRESH_MS } from '../config';
import { getReading, getLiveHistory, toHistEntry } from '../utils/api';

export function useAtmos() {
  const [mode, setMode]             = useState('demo');
  const [data, setData]             = useState(null);
  const [history, setHistory]       = useState([]);
  const [alertCount, setAlertCount] = useState(0);
  const [alerts, setAlerts]         = useState([]); // log anomali (untuk halaman Alerts)

  // ref agar loop interval selalu membaca mode terbaru tanpa restart interval
  const modeRef = useRef('demo');

  async function loop() {
    const d = await getReading(modeRef.current);
    setData(d);
    if (!d.error && !d.waiting) {
      setHistory(prev => {
        const next = [...prev, toHistEntry(d)];
        return next.length > MAX_HISTORY ? next.slice(1) : next;
      });
      if (d.is_anomaly) {
        setAlertCount(c => c + 1);
        setAlerts(prev => [
          { time: new Date(), aqi: d.aqi, gas: d.gas_ppm, category: d.category },
          ...prev,
        ].slice(0, 50));
      }
    }
  }

  // satu interval, tidak restart saat mode berubah
  useEffect(() => {
    loop();
    const id = setInterval(loop, REFRESH_MS);
    return () => clearInterval(id);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function switchMode(newMode) {
    modeRef.current = newMode;
    setMode(newMode);
    setHistory([]);
    if (newMode === 'live') {
      const past = await getLiveHistory(MAX_HISTORY);
      setHistory(past);
    }
  }

  return { mode, data, history, alertCount, alerts, switchMode };
}