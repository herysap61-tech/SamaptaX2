/** Konstanta aplikasi. Tidak bergantung pada DOM, sehingga aman diuji di Node. */
export const SCHEMA_VERSION = 1;
export const TOTAL_WEEKS = 16;

export const DAYS = Object.freeze(['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu']);

export const PHASES = Object.freeze([
  { name: 'Adaptasi', from: 1, to: 3 },
  { name: 'Fondasi', from: 4, to: 7 },
  { name: 'Peningkatan', from: 8, to: 11 },
  { name: 'Target', from: 12, to: 16 },
]);

/** Definisi jenis tes. Menambah tes baru cukup dengan menambah entri di sini dan di DEFAULT_STATE.targets. */
export const METRICS = Object.freeze([
  { key: 'run', label: 'Lari 12 menit', short: 'Lari', unit: 'm', higherIsBetter: true, step: 1 },
  { key: 'pullUp', label: 'Pull-up 1 menit', short: 'Pull-up', unit: 'kali', higherIsBetter: true, step: 1 },
  { key: 'sitUp', label: 'Sit-up 1 menit', short: 'Sit-up', unit: 'kali', higherIsBetter: true, step: 1 },
  { key: 'pushUp', label: 'Push-up 1 menit', short: 'Push-up', unit: 'kali', higherIsBetter: true, step: 1 },
  { key: 'shuttle', label: 'Shuttle run 6×10 m', short: 'Shuttle', unit: 'detik', higherIsBetter: false, step: 0.1 },
]);

export const WARMUP_STEPS = Object.freeze([
  'Putar pergelangan kaki 10 kali per sisi',
  'Ayunan lutut tinggi dan tendangan tumit 1 menit',
  'Lingkaran pinggul dan lunge dinamis 1 menit',
  'Putar bahu dan lengan 1 menit',
]);
