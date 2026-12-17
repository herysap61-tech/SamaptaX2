import { h } from '../dom.js';
import { DAYS, PHASES } from '../../config/constants.js';
import { currentWeek, phaseIndexForWeek, sessionFor } from '../../domain/program.js';

const describe = (t) =>
  `Lari ${t.run ? `${t.run} m` : 'run-walk 20 mnt'} · Pull-up ${t.pullUp ? `${t.pullUp} kali` : 'dead hang dan negative'} · ` +
  `Sit-up ${t.sitUp} · Push-up ${t.pushUp} · Shuttle ${t.shuttle ? `< ${t.shuttle} dtk` : 'teknik'}`;

export function renderToday({ store, ui, render }) {
  const state = store.get();
  const week = currentWeek(state);
  const phase = phaseIndexForWeek(week);
  const { name, from, to } = PHASES[phase];

  return h(
    'section',
    null,
    h(
      'div',
      { class: 'card hero' },
      h('h2', null, `Fase ${name}`),
      h('p', { class: 'sub' }, `Minggu ${from}–${to}. Target fase (estimasi, bisa kamu ubah di Profil):`),
      h('p', null, describe(state.targets[phase])),
    ),
    h(
      'div',
      { class: 'days', role: 'group', 'aria-label': 'Pilih hari' },
      DAYS.map((d, i) =>
        h(
          'button',
          {
            class: 'g',
            'aria-pressed': String(i === ui.day),
            onClick: () => {
              ui.day = i;
              render();
            },
          },
          d.slice(0, 3),
        ),
      ),
    ),
    h(
      'div',
      { class: 'card' },
      h('h3', null, DAYS[ui.day]),
      h(
        'ul',
        { class: 'list' },
        sessionFor(week, ui.day).map((item) => h('li', null, item)),
      ),
    ),
    week <= 3 &&
      h(
        'p',
        { class: 'warn' },
        'Tiga minggu pertama fokus adaptasi tendon dan sendi. Jangan menambah volume di luar jadwal dan beri jeda minimal 1 hari antar sesi lari.',
      ),
    h(
      'p',
      { class: 'warn' },
      'Nyeri tajam, nyeri tulang kering yang menetap, atau nyeri bahu: hentikan sesi dan istirahat. Bila berlanjut lebih dari 3 hari, periksa ke dokter.',
    ),
    h(
      'button',
      {
        class: 'b block',
        onClick: () => {
          ui.tab = 'timer';
          render();
        },
      },
      'Siap latihan: ke timer',
    ),
  );
}
