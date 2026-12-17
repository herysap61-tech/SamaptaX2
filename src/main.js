import { TOTAL_WEEKS, PHASES, WARMUP_STEPS } from './config/constants.js';
import { currentWeek, phaseIndexForWeek, dayIndexOf } from './domain/program.js';
import { createStorage } from './services/storage.js';
import { createStore } from './state/store.js';
import { h } from './ui/dom.js';
import { renderToday } from './ui/views/today.js';
import { createTimerView } from './ui/views/timer.js';
import { renderLog } from './ui/views/log.js';
import { renderProgress } from './ui/views/progress.js';
import { renderProfile } from './ui/views/profile.js';

const storage = createStorage();
const store = createStore(storage.load(), (state) => storage.save(state));

/** State UI sementara (tidak disimpan): tab aktif, hari terpilih, centang pemanasan, dll. */
const ui = {
  tab: 'today',
  day: dayIndexOf(),
  warm: WARMUP_STEPS.map(() => false),
  metric: 'run',
  notice: '',
  confirmReset: false,
};

const VIEWS = {
  today: renderToday,
  timer: createTimerView(),
  log: renderLog,
  progress: renderProgress,
  profile: renderProfile,
};
const TABS = [
  ['today', 'Latihan'],
  ['timer', 'Timer'],
  ['log', 'Catat'],
  ['progress', 'Progres'],
  ['profile', 'Profil'],
];

const $subtitle = document.getElementById('subtitle');
const $view = document.getElementById('view');
const $tabs = document.getElementById('tabs');
const ctx = { store, ui, render };

function go(tab) {
  ui.tab = tab;
  ui.notice = '';
  ui.confirmReset = false;
  render();
  window.scrollTo(0, 0);
}

function render() {
  const week = currentWeek(store.get());
  $subtitle.textContent = `Minggu ${week} dari ${TOTAL_WEEKS} · fase ${PHASES[phaseIndexForWeek(week)].name}`;
  $tabs.replaceChildren(
    ...TABS.map(([id, label]) =>
      h('button', { role: 'tab', 'aria-selected': String(ui.tab === id), onClick: () => go(id) }, label),
    ),
  );
  $view.replaceChildren(VIEWS[ui.tab](ctx));
}

store.subscribe(render);
render();

if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
