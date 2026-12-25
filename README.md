# simulasi-metode-sainte-lague

Aplikasi web statis simulasi metode Sainte-Lague: alokasi kursi tahap demi tahap (pembagi 1, 3, 5, ...), tabel pembagi, ambang batas, perbandingan Hamilton, dan grafik kursi per partai tanpa dependensi.

## Struktur Proyek

```
simulasi-metode-sainte-lague/
├── .gitignore
├── index.html
├── css/
│   ├── style.css
├── data/
│   ├── sample_dapil.json
├── js/
│   ├── divisorsTable.js
│   ├── sainteLague.js
│   ├── ui.js
```

## Cara Menjalankan

```bash
pip install -r requirements.txt
# Buka index.html langsung di browser, atau:
python3 -m http.server 8000
```

Data contoh ada di `data/sample_dapil.json`; semua perhitungan berjalan di browser (client-side).

## Catatan Data

Data di folder `data/` adalah data sintetis/contoh yang dihasilkan dengan seed tetap
agar proyek dapat dijalankan langsung. Ganti dengan data asli (BMKG, BPS, OpenStreetMap,
dsb.) dengan skema kolom yang sama.

## Lisensi

MIT
