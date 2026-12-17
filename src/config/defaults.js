import { SCHEMA_VERSION } from './constants.js';

/**
 * State awal aplikasi. Nilai target adalah estimasi umum, bukan standar resmi instansi mana pun.
 * Nilai 0 berarti "belum diukur pada fase ini".
 */
export const DEFAULT_STATE = Object.freeze({
  schemaVersion: SCHEMA_VERSION,
  startDate: '',
  weekOverride: 0,
  profile: { age: 0, heightCm: 0, weightKg: 0, notes: '' },
  targets: [
    { run: 0, pullUp: 0, sitUp: 12, pushUp: 10, shuttle: 0 },
    { run: 1800, pullUp: 2, sitUp: 20, pushUp: 18, shuttle: 20 },
    { run: 2200, pullUp: 5, sitUp: 28, pushUp: 26, shuttle: 18.8 },
    { run: 2500, pullUp: 8, sitUp: 35, pushUp: 35, shuttle: 17.5 },
  ],
  logs: [],
});
