import { h } from '../dom.js';
import { METRICS } from '../../config/constants.js';
import { createLogEntry } from '../../domain/metrics.js';

const PAIN = ['0. Tidak ada', '1. Pegal ringan', '2. Nyeri, mengganggu', '3. Nyeri tajam'];

export function renderLog({ store, ui, render }) {
  let shuttleInput;
  let startedAt = 0;
  let handle = null;
  const readout = h('div', { class: 'sub center' }, '0.0 dtk');

  const toggleStopwatch = (e) => {
    if (handle) {
      clearInterval(handle);
      handle = null;
      shuttleInput.value = ((Date.now() - startedAt) / 1000).toFixed(1);
      e.target.textContent = 'Mulai stopwatch';
    } else {
      startedAt = Date.now();
      handle = setInterval(() => {
        readout.textContent = `${((Date.now() - startedAt) / 1000).toFixed(1)} dtk`;
      }, 100);
      e.target.textContent = 'Stop';
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const values = Object.fromEntries(METRICS.map((m) => [m.key, parseFloat(form.get(m.key))]));
    const entry = createLogEntry(form.get('date'), values, Number(form.get('pain')));
    if (!entry) {
      ui.notice = 'Isi minimal satu hasil sebelum menyimpan.';
      return render();
    }
    ui.notice =
      entry.pain >= 2
        ? 'Tersimpan. Nyeri level 2 ke atas: istirahat 2–3 hari tanpa menambah beban, dan periksa ke dokter bila tidak membaik.'
        : 'Tersimpan.';
    store.set((s) => ({ ...s, logs: [...s.logs, entry] }));
  };

  const field = (m) => {
    const input = h('input', {
      id: `f-${m.key}`,
      name: m.key,
      type: 'number',
      min: 0,
      step: m.step,
      inputmode: 'decimal',
    });
    if (m.key === 'shuttle') shuttleInput = input;
    return h('div', null, h('label', { for: input.id }, `${m.label} (${m.unit})`), input);
  };

  return h(
    'section',
    null,
    h(
      'form',
      { class: 'card', onSubmit },
      h('h3', null, 'Catat hasil latihan'),
      h('p', { class: 'sub' }, 'Isi hanya yang kamu ukur hari ini.'),
      h('label', { for: 'f-date' }, 'Tanggal'),
      h('input', {
        id: 'f-date',
        name: 'date',
        type: 'date',
        required: true,
        value: new Date().toISOString().slice(0, 10),
      }),
      METRICS.map(field),
      h(
        'div',
        { class: 'row' },
        h('button', { type: 'button', class: 'g', onClick: toggleStopwatch }, 'Mulai stopwatch'),
      ),
      readout,
      h('label', { for: 'f-pain' }, 'Nyeri hari ini'),
      h(
        'select',
        { id: 'f-pain', name: 'pain' },
        PAIN.map((t, i) => h('option', { value: i }, t)),
      ),
      h('button', { type: 'submit', class: 'b block' }, 'Simpan catatan'),
      h('p', { class: 'sub', role: 'status' }, ui.notice),
    ),
  );
}
