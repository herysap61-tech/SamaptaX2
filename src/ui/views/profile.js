import { h } from '../dom.js';
import { METRICS, PHASES, TOTAL_WEEKS } from '../../config/constants.js';
import { bmi } from '../../domain/metrics.js';
import { parseState, serializeState, freshState } from '../../services/storage.js';

const num = (v) => (Number.isFinite(parseFloat(v)) ? parseFloat(v) : 0);

export function renderProfile({ store, ui, render }) {
  const state = store.get();
  const { profile } = state;
  const index = bmi(profile.heightCm, profile.weightKg);

  const onSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    ui.notice = 'Profil tersimpan.';
    store.set((s) => ({
      ...s,
      startDate: f.get('startDate'),
      weekOverride: num(f.get('weekOverride')),
      profile: {
        age: num(f.get('age')),
        heightCm: num(f.get('heightCm')),
        weightKg: num(f.get('weightKg')),
        notes: f.get('notes'),
      },
      targets: s.targets.map((t, i) => Object.fromEntries(METRICS.map((m) => [m.key, num(f.get(`t-${i}-${m.key}`))]))),
    }));
  };

  const exportData = () => {
    const url = URL.createObjectURL(new Blob([serializeState(store.get())], { type: 'application/json' }));
    h('a', { href: url, download: `samapta-cadangan-${new Date().toISOString().slice(0, 10)}.json` }).click();
    URL.revokeObjectURL(url);
  };

  const importData = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const next = parseState(await file.text());
      ui.notice = 'Cadangan dipulihkan.';
      store.set(() => next);
    } catch (err) {
      ui.notice = err.message;
      render();
    }
  };

  const input = (id, label, props) => [h('label', { for: id }, label), h('input', { id, name: id, ...props })];

  return h(
    'section',
    null,
    h(
      'form',
      { onSubmit },
      h(
        'div',
        { class: 'card' },
        h('h3', null, 'Profil'),
        h(
          'div',
          { class: 'row' },
          h('div', null, input('age', 'Usia', { type: 'number', min: 0, value: profile.age || '' })),
          h('div', null, input('heightCm', 'Tinggi (cm)', { type: 'number', min: 0, value: profile.heightCm || '' })),
          h(
            'div',
            null,
            input('weightKg', 'Berat (kg)', { type: 'number', min: 0, step: 0.1, value: profile.weightKg || '' }),
          ),
        ),
        h('p', { class: 'sub' }, index ? `IMT: ${index}` : 'Isi tinggi dan berat untuk melihat IMT.'),
        input('startDate', 'Tanggal mulai program', { type: 'date', value: state.startDate }),
        h('label', { for: 'weekOverride' }, 'Paksa minggu ke-'),
        h(
          'select',
          { id: 'weekOverride', name: 'weekOverride' },
          h('option', { value: 0 }, 'Otomatis'),
          Array.from({ length: TOTAL_WEEKS }, (_, i) =>
            h('option', { value: i + 1, selected: state.weekOverride === i + 1 }, i + 1),
          ),
        ),
        h('label', { for: 'notes' }, 'Catatan syarat dan kesehatan'),
        h('textarea', { id: 'notes', name: 'notes', rows: 3 }, profile.notes),
      ),
      h(
        'div',
        { class: 'card' },
        h('h3', null, 'Target per fase'),
        h(
          'p',
          { class: 'warn' },
          'Angka bawaan hanya estimasi. Ganti dengan standar resmi dari tes yang kamu tuju. Isi 0 untuk "belum diukur".',
        ),
        h(
          'div',
          { class: 'tw' },
          h(
            'table',
            null,
            h(
              'tr',
              null,
              h('th', null, 'Fase'),
              METRICS.map((m) => h('th', null, `${m.short} (${m.unit})`)),
            ),
            state.targets.map((t, i) =>
              h(
                'tr',
                null,
                h('td', null, PHASES[i].name),
                METRICS.map((m) =>
                  h(
                    'td',
                    null,
                    h('input', {
                      class: 'cell',
                      name: `t-${i}-${m.key}`,
                      'aria-label': `${PHASES[i].name} ${m.short}`,
                      type: 'number',
                      min: 0,
                      step: m.step,
                      value: t[m.key],
                    }),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
      h('button', { type: 'submit', class: 'b block' }, 'Simpan profil'),
      h('p', { class: 'sub', role: 'status' }, ui.notice),
    ),
    h(
      'div',
      { class: 'card' },
      h('h3', null, 'Cadangan data'),
      h(
        'p',
        { class: 'sub' },
        'Data hanya tersimpan di peramban ini. Ekspor secara berkala atau sebelum ganti perangkat.',
      ),
      h(
        'div',
        { class: 'row' },
        h('button', { class: 'g', onClick: exportData }, 'Ekspor JSON'),
        h(
          'label',
          { class: 'g filebtn' },
          'Impor JSON',
          h('input', { type: 'file', accept: 'application/json', onChange: importData }),
        ),
      ),
    ),
    h(
      'div',
      { class: 'card' },
      h(
        'button',
        {
          class: 'g',
          onClick: () => {
            if (!ui.confirmReset) {
              ui.confirmReset = true;
              return render();
            }
            ui.confirmReset = false;
            ui.notice = 'Semua data dihapus.';
            store.set(() => freshState());
          },
        },
        ui.confirmReset ? 'Yakin? Tekan lagi untuk menghapus semua data' : 'Hapus semua data',
      ),
    ),
  );
}
