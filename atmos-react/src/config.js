// Ganti jika API ML berjalan di host/port lain
export const API_URL = 'http://127.0.0.1:8000';

// Kategori & warna (selaras dengan config.yaml backend)
export const CATS = [
  { name: 'Good',           min: 0,   max: 50,   varc: '--good',          short: 'Udara bersih dan aman.',                    desc: 'Udara bersih dan sehat. Aman untuk semua aktivitas di luar ruangan.' },
  { name: 'Moderate',       min: 51,  max: 100,  varc: '--moderate',      short: 'Masih dapat diterima untuk aktivitas luar.', desc: 'Kualitas udara dapat diterima. Sebagian orang sensitif perlu sedikit waspada.' },
  { name: 'Unhealthy',      min: 101, max: 150,  varc: '--unhealthy',     short: 'Tidak sehat untuk kelompok sensitif.',      desc: 'Mulai tidak sehat. Kelompok sensitif sebaiknya kurangi aktivitas berat di luar.' },
  { name: 'Very Unhealthy', min: 151, max: 200,  varc: '--veryunhealthy', short: 'Berisiko bagi kesehatan semua orang.',      desc: 'Sangat tidak sehat. Sebaiknya batasi waktu di luar ruangan.' },
  { name: 'Hazardous',      min: 201, max: 9999, varc: '--hazardous',     short: 'Sangat berbahaya untuk kesehatan.',         desc: 'Berbahaya. Hindari aktivitas di luar ruangan dan gunakan pelindung.' },
];

// Insight per kategori
export const INSIGHTS = {
  'Good':           { title: 'Kualitas udara baik 🌿',           text: 'Pertahankan lingkungan bersih untuk udara yang lebih sehat.' },
  'Moderate':       { title: 'Kualitas udara sedang 🍃',          text: 'Masih aman, namun pantau terus terutama bagi yang sensitif.' },
  'Unhealthy':      { title: 'Udara mulai tidak sehat ⚠️',       text: 'Kurangi aktivitas berat di luar ruangan, terutama kelompok sensitif.' },
  'Very Unhealthy': { title: 'Udara sangat tidak sehat ⚠️',      text: 'Batasi waktu di luar ruangan dan pertimbangkan memakai masker.' },
  'Hazardous':      { title: 'Udara berbahaya 🚨',               text: 'Hindari aktivitas luar ruangan. Gunakan pelindung pernapasan.' },
};

// Breakpoint ppm -> AQI (identik dengan src/aqi.py backend)
export const BP = [
  [0,    400,   0,   50],
  [400,  1000,  51,  100],
  [1000, 2000,  101, 150],
  [2000, 5000,  151, 200],
  [5000, 10000, 201, 300],
];

// Titik sensor kampus (simulasi multi-lokasi)
export const NODES = [
  { nm: 'Gerbang Utama', off: 1.35 },
  { nm: 'Area Parkir',   off: 1.60 },
  { nm: 'Kantin',        off: 1.15 },
  { nm: 'Taman / Lab',   off: 0.70 },
];

export const MAX_HISTORY = 44;
export const REFRESH_MS  = 2500;
