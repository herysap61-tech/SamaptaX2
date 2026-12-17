/** Preset timer. Setiap segmen: { label, seconds }. */
const repeat = (n, ...segments) => Array.from({ length: n }, () => segments).flat();

export const WARMUP_PRESET = Object.freeze({
  id: 'warmup',
  label: 'Pemanasan 5 menit',
  segments: [{ label: 'Pemanasan', seconds: 300 }],
});

export const PRESETS = Object.freeze([
  {
    id: 'runWalk',
    label: 'Run-walk 20 mnt',
    segments: repeat(5, { label: 'Lari pelan', seconds: 120 }, { label: 'Jalan cepat', seconds: 120 }),
  },
  { id: 'run12', label: 'Lari 12 mnt', segments: [{ label: 'Lari 12 menit', seconds: 720 }] },
  { id: 'oneMin', label: 'Maks 1 mnt', segments: [{ label: 'Maksimal', seconds: 60 }] },
  { id: 'deadHang', label: 'Dead hang 30 dtk', segments: [{ label: 'Dead hang', seconds: 30 }] },
  { id: 'rest', label: 'Istirahat 90 dtk', segments: [{ label: 'Istirahat', seconds: 90 }] },
]);
