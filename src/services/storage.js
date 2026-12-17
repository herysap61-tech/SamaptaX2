import { SCHEMA_VERSION, PHASES } from '../config/constants.js';
import { DEFAULT_STATE } from '../config/defaults.js';

const KEY = 'samapta:state';
const fresh = () => structuredClone(DEFAULT_STATE);

export const serializeState = (state) => JSON.stringify(state, null, 2);

/** Validasi dan normalisasi teks JSON menjadi state. Melempar Error berpesan jelas bila tidak valid. */
export function parseState(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('Berkas bukan JSON yang valid.');
  }
  const ok =
    data &&
    data.schemaVersion === SCHEMA_VERSION &&
    Array.isArray(data.logs) &&
    Array.isArray(data.targets) &&
    data.targets.length === PHASES.length;
  if (!ok) throw new Error('Format cadangan tidak dikenali.');
  return { ...fresh(), ...data };
}

/**
 * Repositori state berbasis Storage API. Backend disuntik agar mudah diuji.
 * Semua kegagalan (kuota penuh, mode privat, data rusak) ditangani tanpa melempar.
 */
export function createStorage(backend = globalThis.localStorage) {
  return {
    load() {
      try {
        const raw = backend.getItem(KEY);
        return raw ? parseState(raw) : fresh();
      } catch {
        return fresh();
      }
    },
    save(state) {
      try {
        backend.setItem(KEY, JSON.stringify(state));
        return true;
      } catch {
        return false;
      }
    },
  };
}

export { fresh as freshState };
