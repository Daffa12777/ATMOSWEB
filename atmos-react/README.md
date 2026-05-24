# ATMOS — Campus Air Quality Dashboard (React + Vite)

Dashboard monitoring kualitas udara kampus secara real-time, dikonversi dari vanilla HTML/JS ke **React 18 + Vite**.

## Stack
- **React 18** — UI components & hooks
- **Vite 5** — dev server & bundler
- **Vanilla SVG** — semua chart digambar dengan SVG imperatif (tidak perlu library chart)

## Struktur Proyek

```
src/
├── config.js              # Konfigurasi terpusat (API URL, CATS, INSIGHTS, BP)
├── main.jsx               # React entry point
├── App.jsx                # Root component + accent color effect
├── index.css              # Semua CSS (identik dengan versi lama)
├── hooks/
│   └── useAtmos.js        # Custom hook: data loop, mode toggle, history
├── utils/
│   ├── aqi.js             # ppmToAqi, catOf, cssVar, hexWash, setAccent
│   ├── api.js             # getDemoReading, getLiveReading, getLiveHistory
│   └── charts.js          # drawChart, drawGauge, drawGasBars, drawWave, drawAqiSpark
└── components/
    ├── Sidebar.jsx         # Sidebar + menu + device card
    ├── TopBar.jsx          # Header + clock + mode toggle
    ├── AqiCard.jsx         # Kartu AQI utama + sparkline
    ├── MetricCard.jsx      # Kartu Gas / Suhu / Kelembaban
    ├── ChartCard.jsx       # Grafik tren AQI
    ├── GaugeCard.jsx       # Gauge setengah lingkaran
    ├── StatusCard.jsx      # Daftar kategori kualitas udara
    └── InsightPanel.jsx    # Panel insight + meta row
```

## Cara Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:5173` di browser.

## Mode Demo vs Live

| Mode   | Keterangan |
|--------|------------|
| Demo   | Data disimulasikan di browser. Selalu hidup untuk presentasi. |
| Live   | Web membaca dari API ML (`GET /latest`, `/history`). API harus berjalan di `http://127.0.0.1:8000`. |

Ganti `API_URL` di `src/config.js` jika API berjalan di host/port berbeda.

## Arsitektur Integrasi

```
ESP32 → POST /ingest → FastAPI (ML) → GET /latest, /history → Dashboard Web
```

Web **tidak** mengirim data sensor — hanya membaca hasil dari API ML.

## Build untuk Produksi

```bash
npm run build     # output ke /dist
npm run preview   # preview hasil build
```
