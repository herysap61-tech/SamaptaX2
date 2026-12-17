import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createStorage, parseState, serializeState, freshState } from '../src/services/storage.js';

const memoryBackend = (initial = {}) => {
  const data = new Map(Object.entries(initial));
  return { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) };
};

test('load mengembalikan state awal bila kosong', () => {
  assert.deepEqual(createStorage(memoryBackend()).load(), freshState());
});

test('save lalu load menghasilkan data yang sama', () => {
  const storage = createStorage(memoryBackend());
  const state = { ...freshState(), startDate: '2026-01-05', logs: [{ date: '2026-01-06', pain: 0, run: 2000 }] };
  assert.equal(storage.save(state), true);
  assert.deepEqual(storage.load(), state);
});

test('load pulih ke state awal bila data rusak', () => {
  const backend = memoryBackend({ 'samapta:state': '{bukan json' });
  assert.deepEqual(createStorage(backend).load(), freshState());
});

test('save mengembalikan false bila penyimpanan gagal', () => {
  const failing = {
    getItem: () => null,
    setItem: () => {
      throw new Error('quota');
    },
  };
  assert.equal(createStorage(failing).save(freshState()), false);
});

test('parseState menolak format yang salah', () => {
  assert.throws(() => parseState('bukan json'), /JSON/);
  assert.throws(() => parseState('{"schemaVersion":99,"logs":[],"targets":[]}'), /tidak dikenali/);
  assert.throws(() => parseState('{"schemaVersion":1,"logs":[],"targets":[]}'), /tidak dikenali/);
});

test('serializeState dan parseState saling berbalik', () => {
  const state = freshState();
  assert.deepEqual(parseState(serializeState(state)), state);
});
