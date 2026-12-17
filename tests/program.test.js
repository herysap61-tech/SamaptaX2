import { test } from 'node:test';
import assert from 'node:assert/strict';
import { phaseIndexForWeek, currentWeek, sessionFor } from '../src/domain/program.js';
import { DAYS, TOTAL_WEEKS } from '../src/config/constants.js';

test('phaseIndexForWeek memetakan batas fase dengan benar', () => {
  const cases = [
    [1, 0],
    [3, 0],
    [4, 1],
    [7, 1],
    [8, 2],
    [11, 2],
    [12, 3],
    [16, 3],
  ];
  for (const [week, phase] of cases) assert.equal(phaseIndexForWeek(week), phase, `minggu ${week}`);
});

test('currentWeek', () => {
  const now = Date.parse('2026-03-01T00:00:00Z');
  const daysAgo = (n) => new Date(now - n * 864e5).toISOString().slice(0, 10);
  assert.equal(currentWeek({ startDate: '', weekOverride: 0 }, now), 1);
  assert.equal(currentWeek({ startDate: daysAgo(8), weekOverride: 0 }, now), 2);
  assert.equal(currentWeek({ startDate: daysAgo(400), weekOverride: 0 }, now), TOTAL_WEEKS);
  assert.equal(currentWeek({ startDate: daysAgo(-10), weekOverride: 0 }, now), 1);
  assert.equal(currentWeek({ startDate: daysAgo(100), weekOverride: 5 }, now), 5);
});

test('sessionFor selalu menghasilkan instruksi untuk setiap minggu dan hari', () => {
  for (let week = 1; week <= TOTAL_WEEKS; week++) {
    for (let day = 0; day < DAYS.length; day++) {
      const items = sessionFor(week, day);
      assert.ok(items.length > 0 && items.every((t) => typeof t === 'string' && t));
    }
  }
});

test('sessionFor menolak indeks hari tidak valid', () => {
  assert.throws(() => sessionFor(1, 7), RangeError);
  assert.throws(() => sessionFor(1, -1), RangeError);
});
