import { PHASES, TOTAL_WEEKS, DAYS } from '../config/constants.js';
import { SESSIONS } from '../data/sessions.js';

const MS_PER_WEEK = 7 * 24 * 60 * 60 * 1000;
const clampWeek = (w) => Math.min(TOTAL_WEEKS, Math.max(1, w));

/** @param {number} week 1..TOTAL_WEEKS @returns {number} indeks fase */
export function phaseIndexForWeek(week) {
  const i = PHASES.findIndex((p) => week <= p.to);
  return i === -1 ? PHASES.length - 1 : i;
}

/**
 * Minggu program saat ini.
 * @param {{startDate: string, weekOverride: number}} state
 * @param {number} [now] epoch ms (bisa disuntik untuk pengujian)
 */
export function currentWeek({ startDate, weekOverride }, now = Date.now()) {
  if (weekOverride > 0) return clampWeek(weekOverride);
  const start = Date.parse(startDate);
  if (Number.isNaN(start)) return 1;
  return clampWeek(Math.floor((now - start) / MS_PER_WEEK) + 1);
}

/** @param {number} week @param {number} dayIndex 0 = Senin @returns {string[]} */
export function sessionFor(week, dayIndex) {
  if (!Number.isInteger(dayIndex) || dayIndex < 0 || dayIndex >= DAYS.length) {
    throw new RangeError(`dayIndex di luar jangkauan: ${dayIndex}`);
  }
  return [...SESSIONS[dayIndex][phaseIndexForWeek(week)]];
}

/** Indeks hari dengan Senin = 0. */
export const dayIndexOf = (date = new Date()) => (date.getDay() + 6) % 7;
