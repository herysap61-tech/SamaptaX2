import { test, mock, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { IntervalTimer } from '../src/services/timer.js';

const SEGMENTS = [
  { label: 'A', seconds: 2 },
  { label: 'B', seconds: 2 },
];

let now;
let calls;

/** Majukan jam palsu dan interval palsu bersamaan, per 250 ms (sama dengan interval timer). */
const advance = (seconds) => {
  for (let i = 0; i < seconds * 4; i++) {
    now += 250;
    mock.timers.tick(250);
  }
};

const create = (segments = SEGMENTS) =>
  new IntervalTimer(
    segments,
    {
      onSegment: () => calls.segment++,
      onFinish: () => calls.finish++,
    },
    () => now,
  );

beforeEach(() => {
  now = 0;
  calls = { segment: 0, finish: 0 };
  mock.timers.enable({ apis: ['setInterval'] });
});

afterEach(() => mock.timers.reset());

test('menolak segmen kosong', () => {
  assert.throws(() => new IntervalTimer([]), RangeError);
});

test('snapshot awal sebelum dimulai', () => {
  const snap = create().snapshot;
  assert.equal(snap.label, 'A');
  assert.equal(snap.next, 'B');
  assert.equal(snap.remaining, 2);
  assert.equal(snap.progress, 0);
  assert.equal(snap.running, false);
});

test('menghitung mundur saat berjalan', () => {
  const timer = create();
  timer.start();
  advance(1.5);
  assert.equal(timer.snapshot.remaining, 0.5);
  assert.equal(timer.snapshot.progress, 1.5 / 4);
  timer.reset();
});

test('jeda menghentikan hitungan dan lanjut dari sisa waktu', () => {
  const timer = create();
  timer.start();
  advance(1);
  timer.pause();
  advance(5);
  assert.equal(timer.snapshot.remaining, 1);
  assert.equal(timer.snapshot.running, false);

  timer.start();
  advance(1);
  assert.equal(timer.snapshot.label, 'B');
  assert.equal(calls.segment, 1);
  timer.reset();
});

test('pindah segmen memicu onSegment dengan label berikutnya', () => {
  const timer = create();
  timer.start();
  advance(2);
  const snap = timer.snapshot;
  assert.equal(snap.index, 1);
  assert.equal(snap.label, 'B');
  assert.equal(snap.next, null);
  assert.equal(calls.segment, 1);
  timer.reset();
});

test('selesai: onFinish sekali, progres 1, dan tidak bisa dimulai lagi', () => {
  const timer = create();
  timer.start();
  advance(4);
  assert.equal(calls.finish, 1);
  assert.equal(timer.snapshot.finished, true);
  assert.equal(timer.snapshot.progress, 1);
  assert.equal(timer.running, false);

  advance(3);
  assert.equal(calls.finish, 1);
  timer.start();
  assert.equal(timer.running, false);
});

test('reset mengembalikan ke segmen pertama dan membolehkan mulai lagi', () => {
  const timer = create();
  timer.start();
  advance(4);
  timer.reset();
  const snap = timer.snapshot;
  assert.equal(snap.index, 0);
  assert.equal(snap.remaining, 2);
  assert.equal(snap.finished, false);
  timer.start();
  assert.equal(timer.running, true);
  timer.reset();
});
