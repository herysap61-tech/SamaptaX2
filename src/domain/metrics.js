import { METRICS } from '../config/constants.js';

/** IMT (kg/m²) satu desimal, atau null bila data belum valid. */
export function bmi(heightCm, weightKg) {
  if (!(heightCm > 0 && weightKg > 0)) return null;
  const m = heightCm / 100;
  return Math.round((weightKg / (m * m)) * 10) / 10;
}

/**
 * Bandingkan hasil dengan target fase.
 * @returns {{hasTarget: boolean, reached: boolean, gap: number}}
 */
export function evaluate(metric, value, target) {
  if (!(target > 0)) return { hasTarget: false, reached: false, gap: 0 };
  const reached = metric.higherIsBetter ? value >= target : value <= target;
  return { hasTarget: true, reached, gap: Math.round(Math.abs(value - target) * 10) / 10 };
}

/**
 * Bentuk entri catatan. Hanya nilai > 0 yang disimpan.
 * @returns {object|null} null bila tidak ada satu pun hasil yang valid
 */
export function createLogEntry(date, values, pain = 0) {
  const entry = { date, pain: Math.min(3, Math.max(0, Number(pain) || 0)) };
  let any = false;
  for (const { key } of METRICS) {
    const v = values[key];
    if (Number.isFinite(v) && v > 0) {
      entry[key] = v;
      any = true;
    }
  }
  return any && date ? entry : null;
}
