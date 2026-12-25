# simulasi-metode-sainte-lague

![Language](https://img.shields.io/badge/Language-JavaScript-F7DF1E?style=flat-square)
![Category](https://img.shields.io/badge/Domain-Tata%20Kelola%20%26%20Sosial-06B6D4?style=flat-square)
![Portfolio](https://img.shields.io/badge/Portfolio-Indonesia%20Applied%20Math-0F172A?style=flat-square)

Aplikasi web statis simulasi metode Sainte-Lague: alokasi kursi tahap demi tahap (pembagi 1, 3, 5, ...), tabel pembagi, ambang batas, perbandingan Hamilton, dan grafik kursi per partai tanpa dependensi.

![Preview simulasi-metode-sainte-lague](assets/preview.png)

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

---

> Bagian dari portofolio **100 Proyek Matematika Terapan & Pemodelan Data Indonesia** oleh [@Anggass-piw](https://github.com/Anggass-piw).
