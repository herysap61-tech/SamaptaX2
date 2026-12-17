# Samapta

Pelatih tes kesamaptaan jasmani: program 16 minggu untuk pemula, timer interval (run-walk, lari 12 menit, set 1 menit),
pemanasan wajib sebelum timer aktif, pencatat hasil, dan grafik progres. Berjalan sepenuhnya di peramban, bisa dipasang
sebagai aplikasi (PWA) dan dipakai offline.

> Angka target bawaan hanyalah estimasi umum, bukan standar resmi instansi mana pun. Ubah di tab **Profil** sesuai
> ketentuan tes yang kamu tuju. Aplikasi ini bukan pengganti saran medis; hentikan latihan bila muncul nyeri tajam.

## Menjalankan

Modul ES membutuhkan server HTTP (tidak bisa dibuka lewat `file://`):

```bash
npm start        # atau: python3 -m http.server 8000
npm install      # sekali saja, untuk ESLint dan Prettier (dev only)
npm test         # unit test (Node >= 20)
npm run check    # lint + cek format + test, sama seperti CI
```

## Deploy ke GitHub Pages

1. Push ke branch `main`.
2. Di **Settings → Pages**, atur **Source** ke **GitHub Actions**.
3. Workflow `.github/workflows/ci.yml` menjalankan lint, cek format, dan tes, lalu men-deploy folder statis. Semua path bersifat relatif,
   jadi aman di `https://<user>.github.io/<repo>/`.

## Arsitektur

```
src/
├─ config/    konstanta, state awal, preset timer
├─ data/      isi program latihan (data murni)
├─ domain/    logika murni tanpa DOM: fase/minggu, IMT, evaluasi target (diuji di tests/)
├─ services/  penyimpanan (localStorage + validasi + migrasi), timer, audio
├─ state/     store kecil dengan subscribe
└─ ui/        dom.js (pembuat elemen aman dari XSS), components/, views/ (satu berkas per tab)
```

Prinsip: `domain/` dan `services/storage.js` tidak menyentuh DOM sehingga bisa diuji di Node. View hanya membaca store
dan memanggil `store.set`. Dependensi bergerak satu arah: `ui → state/services → domain → config/data`.

## Kualitas kode

- **ESLint** (`eslint.config.js`, flat config) dan **Prettier** (`.prettierrc.json`): `npm run lint`, `npm run format`.
- **Tes**: `tests/` memakai `node:test`. Timer diuji dengan jam dan interval palsu (`mock.timers`), jadi tidak ada `sleep`.
- Dependensi hanya untuk pengembangan. Aplikasi yang di-deploy tidak memakai paket npm sama sekali.

## Mengubah isi

- Program latihan: `src/data/sessions.js`
- Jenis tes baru: tambah di `METRICS` (`config/constants.js`) dan kolom target di `config/defaults.js`
- Format data berubah: naikkan `SCHEMA_VERSION` dan tulis migrasi di `services/storage.js`

## Privasi

Tidak ada server, akun, atau pelacakan. Data hanya di `localStorage` peramban; gunakan Ekspor/Impor JSON untuk cadangan.

## Lisensi

MIT. Lihat `LICENSE` dan ganti nama pemegang hak cipta sesuai kebutuhan.
