import { s } from '../dom.js';

/**
 * Grafik garis sederhana dengan garis target putus-putus.
 * @param {{points: {label: string, value: number}[], target?: number}} opts points tidak boleh kosong
 */
export function lineChart({ points, target }) {
  const [L, R, T, B] = [36, 306, 20, 140];
  const values = points.map((p) => p.value);
  if (target > 0) values.push(target);
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (min === max) {
    min -= 1;
    max += 1;
  }
  const pad = (max - min) * 0.15;
  min -= pad;
  max += pad;

  const x = (i) => L + (points.length > 1 ? i / (points.length - 1) : 0.5) * (R - L);
  const y = (v) => B - ((v - min) / (max - min)) * (B - T);

  return s(
    'svg',
    { viewBox: '0 0 320 170', role: 'img', 'aria-label': 'Grafik progres', class: 'chart' },
    target > 0 && [
      s('line', { x1: L, x2: R, y1: y(target), y2: y(target), class: 'chart-target' }),
      s('text', { x: L + 2, y: y(target) - 4 }, `target fase ${target}`),
    ],
    s('polyline', { points: points.map((p, i) => `${x(i)},${y(p.value)}`).join(' '), class: 'chart-line' }),
    points.map((p, i) => s('circle', { cx: x(i), cy: y(p.value), r: 3.5, class: 'chart-dot' })),
    s('text', { x: L, y: 160 }, points[0].label),
    s('text', { x: R, y: 160, 'text-anchor': 'end' }, points.at(-1).label),
  );
}
