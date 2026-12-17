import { h } from '../dom.js';
import { WARMUP_STEPS } from '../../config/constants.js';
import { PRESETS, WARMUP_PRESET } from '../../config/presets.js';
import { IntervalTimer } from '../../services/timer.js';
import { cue, primeAudio } from '../../services/audio.js';

const fmt = (sec) => {
  const t = Math.ceil(sec);
  return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
};

/**
 * Timer harus tetap berjalan saat tampilan dirender ulang, jadi instance-nya dipegang
 * oleh closure factory ini dan bukan oleh DOM.
 */
export function createTimerView() {
  let preset = PRESETS[0];
  let timer;
  let paint = () => {};

  const select = (next) => {
    timer?.reset();
    preset = next;
    timer = new IntervalTimer(next.segments, {
      onTick: (snap) => paint(snap),
      onSegment: () => cue('segment'),
      onFinish: () => cue('finish'),
    });
  };
  select(PRESETS[0]);

  return function renderTimer({ ui, render }) {
    const unlocked = ui.warm.every(Boolean) || preset === WARMUP_PRESET;

    const label = h('div', { class: 'sub center' });
    const clock = h('div', { class: 'clock' });
    const fill = h('i');
    const next = h('div', { class: 'sub center' });
    const toggle = h('button', {
      class: 'b',
      disabled: !unlocked,
      onClick: () => {
        primeAudio();
        timer.running ? timer.pause() : timer.start();
      },
    });

    paint = (snap) => {
      label.textContent = snap.finished
        ? 'Selesai. Catat hasilmu di tab Catat.'
        : `${snap.label} · tahap ${snap.index + 1}/${snap.count}`;
      clock.textContent = fmt(snap.remaining);
      fill.style.width = `${Math.min(100, snap.progress * 100)}%`;
      next.textContent = snap.next ? `Berikutnya: ${snap.next}` : '';
      toggle.textContent = snap.running ? 'Jeda' : 'Mulai';
    };
    paint(timer.snapshot);

    const choose = (p) => () => {
      select(p);
      render();
    };

    return h(
      'section',
      null,
      h(
        'div',
        { class: 'card' },
        h('h3', null, 'Pemanasan wajib'),
        h('p', { class: 'sub' }, 'Centang semua langkah. Timer latihan baru aktif setelah itu.'),
        WARMUP_STEPS.map((step, i) =>
          h(
            'label',
            { class: 'chk' },
            h('input', {
              type: 'checkbox',
              checked: ui.warm[i],
              onChange: (e) => {
                ui.warm[i] = e.target.checked;
                render();
              },
            }),
            step,
          ),
        ),
        h('button', { class: 'g', onClick: choose(WARMUP_PRESET) }, WARMUP_PRESET.label),
      ),
      h(
        'div',
        { class: 'card' },
        label,
        clock,
        h('div', { class: 'bar', 'aria-hidden': 'true' }, fill),
        next,
        h(
          'div',
          { class: 'row' },
          toggle,
          h(
            'button',
            {
              class: 'g',
              onClick: () => {
                timer.reset();
                paint(timer.snapshot);
              },
            },
            'Reset',
          ),
        ),
        !unlocked && h('p', { class: 'warn' }, 'Selesaikan pemanasan untuk mengaktifkan tombol Mulai.'),
      ),
      h(
        'div',
        { class: 'card' },
        h('h3', null, 'Preset'),
        h(
          'div',
          { class: 'row' },
          PRESETS.map((p) =>
            h('button', { class: 'g', 'aria-pressed': String(p === preset), onClick: choose(p) }, p.label),
          ),
        ),
      ),
    );
  };
}
