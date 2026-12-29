# EcoNode

![Banner EcoNode: dashboard Executive Overview di jendela browser dan landing page di layar HP](docs/readme/banner.png)

EcoNode adalah prototipe antarmuka platform Green FinOps: satu tempat untuk melihat biaya cloud, emisi karbon, umur server fisik, dan laporan keberlanjutan. Proyek ini dibuat untuk UNIBPRENEUR COMPETITION (UPC) 2026 oleh tim Informatika Universitas Bhinneka PGRI Tulungagung.

**[Buka demo](https://vinxy-id.github.io/econode-platform/)** atau langsung ke [dashboard](https://vinxy-id.github.io/econode-platform/?tab=overview).

> [!NOTE]
> Repo ini hanya berisi frontend. Semua angka, daftar server, status "Live Telemetry", dan rekomendasi AI adalah **data contoh** yang ditulis di kode, terutama di [`src/data/mockData.ts`](src/data/mockData.ts). Belum ada koneksi ke penyedia cloud, GitHub, atau model AI. Tombol seperti "Terapkan" dan "Buat PR" hanya mengubah tampilan.

## Tampilan

### Modul dashboard

![Tiga modul dashboard: Cloud & Code Profiler dengan tabel utilisasi server, Circular Server Tracker dengan grafik Capex dan e-waste, serta laporan ESG & GreenMetric](docs/readme/modul-dashboard.png)

### Landing page

![Landing page EcoNode di jendela browser dan simulator ROI di layar HP](docs/readme/landing-page.png)

## Fitur

| Bagian | Isi |
| --- | --- |
| **Landing page** | Pengenalan produk, simulator ROI dengan dua slider (biaya cloud dan jumlah server), rancangan arsitektur, harga, dan tim |
| **Executive Overview** | Ringkasan KPI, grafik tren biaya dan emisi enam bulan, serta tiga contoh rekomendasi yang bisa disimulasikan |
| **Cloud & Code Profiler** | Tabel resource lima penyedia dengan pencarian, filter, dan simulasi penghematan, ditambah contoh temuan kode boros energi |
| **Circular Server Tracker** | Grafik Capex dan e-waste per kuartal, inventaris server lama, dan profil siklus hidup server yang dipilih |
| **ESG & GreenMetric** | Tabel indikator dengan filter standar, unduh CSV, dan cetak atau simpan PDF lewat dialog cetak browser |

Simulator ROI menghitung langsung di browser dengan faktor tetap, misalnya penghematan 31% dari biaya cloud. Hasilnya ilustrasi, bukan perkiraan untuk kondisi nyata.

Landing page menyesuaikan layar HP. Dashboard saat ini dirancang untuk layar desktop.

## Teknologi

- React 18 dan TypeScript
- Vite 5
- Tailwind CSS 3
- Recharts untuk grafik dan Lucide untuk ikon
- GitHub Actions untuk deploy ke GitHub Pages

FastAPI, Go, TimescaleDB, dan Next.js yang disebut di bagian arsitektur landing page adalah rancangan sistem, belum ada di repo ini.

## Struktur folder

```text
├── .github/workflows/deploy.yml   # Build dan deploy ke GitHub Pages
├── docs/readme/                   # Gambar untuk README
├── scripts/readme/                # Skrip pembuat gambar README
├── src/
│   ├── components/                # Landing page, sidebar, dan modul dashboard
│   ├── data/mockData.ts           # Tipe dan data contoh
│   ├── App.tsx                    # Perpindahan halaman dan tab
│   ├── index.css                  # Gaya global
│   └── main.tsx                   # Titik masuk aplikasi
├── index.html
├── tailwind.config.js
└── vite.config.ts
```

## Menjalankan secara lokal

Butuh Node.js 20 atau lebih baru.

```bash
git clone https://github.com/Vinxy-id/econode-platform.git
cd econode-platform
npm ci
npm run dev
```

Buka alamat yang muncul di terminal, biasanya `http://localhost:5173`. Tambahkan `?tab=overview`, `?tab=profiler`, `?tab=circular`, atau `?tab=esg` untuk langsung membuka modul tertentu.

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan |
| `npm run build` | Memeriksa tipe dan membuat versi produksi di `dist/` |
| `npm run preview` | Melihat hasil build secara lokal |

Setiap push ke branch `main` otomatis di-deploy ke GitHub Pages.

## Memperbarui gambar README

Skrip ini menjalankan aplikasi di port 4105, mengambil screenshot, menyusun mockup, lalu menghentikan servernya sendiri. Butuh Google Chrome dan koneksi internet untuk memuat font.

```bash
npm install --no-save playwright-core
node scripts/readme/render.mjs
```

Opsi `--no-save` menjaga `package.json` tetap sama. Port bisa diganti lewat variabel lingkungan `PORT`. Bila `playwright-core` dipasang di folder lain, isi `PLAYWRIGHT_DIR` dengan folder tersebut.

Halaman yang diambil diatur di `scripts/readme/render.mjs`, sedangkan tata letak mockup ada di `scripts/readme/mockup.mjs` dan `mockup.css`.

## Tim

| Nama | Peran |
| --- | --- |
| Alvin Widiantara | CEO & Business/FinOps Strategy |
| Muhammad Farid Firdaus | CTO & Cloud/Backend Engineer |
| Davin Putra Fibrian | CPO & AI/Frontend Engineer |

Pembimbing: Yayak Kartika Sari, M.Kom.
