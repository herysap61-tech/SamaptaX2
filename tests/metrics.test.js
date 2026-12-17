import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bmi, evaluate, createLogEntry } from '../src/domain/metrics.js';
import { METRICS } from '../src/config/constants.js';

const byKey = (k) => METRICS.find((m) => m.key === k);

test('bmi', () => {
  assert.equal(bmi(167, 61), 21.9);
  assert.equal(bmi(0, 61), null);
  assert.equal(bmi(167, 0), null);
});

test('evaluate: metrik "makin tinggi makin baik"', () => {
  assert.deepEqual(evaluate(byKey('run'), 2500, 2400), { hasTarget: true, reached: true, gap: 100 });
  assert.equal(evaluate(byKey('run'), 2000, 2400).reached, false);
});

test('evaluate: shuttle run "makin kecil makin baik"', () => {
  assert.equal(evaluate(byKey('shuttle'), 17.4, 17.5).reached, true);
  assert.deepEqual(evaluate(byKey('shuttle'), 19, 17.5), { hasTarget: true, reached: false, gap: 1.5 });
});

test('evaluate: tanpa target', () => {
  assert.equal(evaluate(byKey('run'), 1000, 0).hasTarget, false);
});

test('createLogEntry hanya menyimpan nilai positif dan menolak entri kosong', () => {
  const entry = createLogEntry('2026-01-05', { run: 2000, pullUp: NaN, sitUp: 0, pushUp: 20, shuttle: NaN }, 1);
  assert.deepEqual(entry, { date: '2026-01-05', pain: 1, run: 2000, pushUp: 20 });
  assert.equal(createLogEntry('2026-01-05', { run: NaN }, 0), null);
  assert.equal(createLogEntry('', { run: 1 }, 0), null);
});

test('createLogEntry membatasi nilai nyeri 0..3', () => {
  assert.equal(createLogEntry('2026-01-05', { run: 1 }, 9).pain, 3);
});
