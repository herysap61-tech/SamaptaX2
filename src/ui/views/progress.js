import { h } from '../dom.js';
import { METRICS } from '../../config/constants.js';
import { currentWeek, phaseIndexForWeek } from '../../domain/program.js';
import { evaluate } from '../../domain/metrics.js';
import { lineChart } from '../components/chart.js';

export function renderProgress({ store, ui, render }) {
  const state = store.get();
  const metric = METRICS.find((m) => m.key === ui.metric) ?? METRICS[0];
  const target = state.targets[phaseIndexForWeek(currentWeek(state))][metric.key];
  const points = state.logs.filter((l) => l[metric.key] > 0).map((l) => ({ label: l.date, value: l[metric.key] }));

  let summary = '';
  if (points.length) {
    const last = points.at(-1).value;
    const result = evaluate(metric, last, target);
    summary =
      `Terakhir: ${last} ${metric.unit}. ` +
      (result.hasTarget
        ? result.reached
          ? 'Sudah mencapai target fase.'
          : `Selisih ${result.gap} ${metric.unit} dari target fase.`
        : '');
  }

  const rows = state.logs.slice(-30).reverse();
  return h(
    'section',
    null,
    h(
      'div',
      { class: 'card' },
      h('h3', null, 'Grafik progres'),
      h(
        'div',
        { class: 'row' },
        METRICS.map((m) =>
          h(
            'button',
            {
              class: 'g',
              'aria-pressed': String(m.key === metric.key),
              onClick: () => {
                ui.metric = m.key;
                render();
              },
            },
            m.short,
          ),
        ),
      ),
      points.length ? lineChart({ points, target }) : h('p', { class: 'sub' }, 'Belum ada data untuk grafik ini.'),
      h('p', { class: 'sub' }, summary),
    ),
    h(
      'div',
      { class: 'card' },
      h('h3', null, 'Riwayat'),
      rows.length
        ? h(
            'div',
            { class: 'tw' },
            h(
              'table',
              null,
              h(
                'tr',
                null,
                ['Tanggal', ...METRICS.map((m) => m.short), 'Nyeri'].map((c) => h('th', null, c)),
              ),
              rows.map((r) =>
                h(
                  'tr',
                  null,
                  h('td', null, r.date),
                  METRICS.map((m) => h('td', null, r[m.key] ?? '–')),
                  h('td', null, r.pain),
                ),
              ),
            ),
          )
        : h('p', { class: 'sub' }, 'Belum ada catatan. Simpan hasil latihan pertamamu di tab Catat.'),
    ),
  );
}
