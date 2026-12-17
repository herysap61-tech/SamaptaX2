/**
 * Isi program latihan. SESSIONS[hari][fase] = daftar instruksi.
 * Hari: 0 = Senin ... 6 = Minggu. Fase: indeks pada PHASES.
 * Murni data: ubah isi program di sini tanpa menyentuh logika.
 */
const same = (...items) => Array.from({ length: 4 }, () => items);

export const SESSIONS = Object.freeze([
  // Senin: lari
  [
    ['Run-walk 20 menit: 2 menit lari pelan + 2 menit jalan cepat'],
    ['Lari pelan 15–20 menit tanpa berhenti, tempo masih bisa bicara'],
    ['Interval 4 × (3 menit cepat + 2 menit pelan), lalu jalan 5 menit'],
    ['Simulasi lari 12 menit penuh, catat jarak'],
  ],
  // Selasa: tubuh bagian atas
  [
    [
      'Dead hang 3 × 20–30 detik',
      'Negative pull-up 3 × 3 (turun 4 detik)',
      'Push-up lutut atau penuh 3 × (maks − 2)',
      'Plank 3 × 30 detik',
    ],
    ['Pull-up penuh atau negatif 4 × (maks − 1)', 'Push-up 4 × (maks − 2)', 'Dips bangku 3 × 10', 'Plank 3 × 45 detik'],
    ['Pull-up 5 set, 1 kali di bawah maks, jeda 90 detik', 'Push-up 4 × (maks − 2)', 'Pull-up grip sempit 3 × 4'],
    ['Pull-up 5 × (maks − 1)', 'Push-up 5 × (maks − 2)', 'Hanging leg raise 3 × 8'],
  ],
  // Rabu: istirahat aktif
  same('Istirahat aktif: jalan santai 30 menit', 'Peregangan betis, paha, dan bahu 10 menit'),
  // Kamis: lari + shuttle
  [
    ['Run-walk 20 menit', 'Latihan teknik belok shuttle 10 m, 5 ulangan pelan'],
    ['Lari pelan 15 menit', 'Shuttle 6 × 10 m, 4 ulangan, jeda 2 menit, catat waktu'],
    ['Interval lari 4 × 3 menit', 'Shuttle 6 × 10 m, 6 ulangan, jeda 90 detik'],
    ['Lari pelan 10 menit', 'Shuttle 6 × 10 m, 6 ulangan cepat, jeda 90 detik'],
  ],
  // Jumat: inti + tarik
  [
    [
      'Sit-up 3 × 8–10 dengan teknik benar',
      'Dead hang dan negative pull-up 3 set',
      'Plank samping 2 × 20 detik per sisi',
    ],
    ['Sit-up 4 × 12', 'Pull-up atau negatif 4 set', 'Leg raise 3 × 10'],
    ['Sit-up 1 menit maksimal, 3 set, jeda 2 menit', 'Pull-up 4 set', 'Push-up 1 menit maksimal 2 set'],
    ['Sit-up 1 menit maksimal, 3 set', 'Pull-up 5 set', 'Push-up 1 menit maksimal 3 set'],
  ],
  // Sabtu: jogging / simulasi
  [
    ['Jogging santai 25–30 menit, boleh run-walk'],
    ['Simulasi seri B: pull-up, sit-up, push-up masing-masing 1 menit, jeda 3 menit, lalu shuttle run'],
    ['Simulasi penuh: lari 12 menit, jeda 10 menit, lalu seri B'],
    ['Simulasi penuh seperti hari tes, catat semua hasil'],
  ],
  // Minggu: istirahat
  same('Istirahat total. Tidur cukup dan makan cukup protein.'),
]);
