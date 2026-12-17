/**
 * Timer bertahap berbasis jam dinding (tidak melenceng saat tab di-throttle).
 * Jam disuntik lewat konstruktor agar mudah diuji.
 */
export class IntervalTimer {
  #segments;
  #cb;
  #clock;
  #index = 0;
  #remaining;
  #endAt = 0;
  #handle = null;
  #finished = false;

  /** @param {{label: string, seconds: number}[]} segments @param {{onTick?, onSegment?, onFinish?}} [callbacks] */
  constructor(segments, callbacks = {}, clock = Date.now) {
    if (!segments.length) throw new RangeError('Segmen timer tidak boleh kosong.');
    this.#segments = segments;
    this.#cb = callbacks;
    this.#clock = clock;
    this.#remaining = segments[0].seconds;
  }

  get running() {
    return this.#handle !== null;
  }

  get snapshot() {
    const seg = this.#segments[this.#index];
    const remaining = this.running ? Math.max(0, (this.#endAt - this.#clock()) / 1000) : this.#remaining;
    const total = this.#segments.reduce((a, s) => a + s.seconds, 0);
    const before = this.#segments.slice(0, this.#index).reduce((a, s) => a + s.seconds, 0);
    return {
      index: this.#index,
      count: this.#segments.length,
      label: seg.label,
      next: this.#segments[this.#index + 1]?.label ?? null,
      remaining,
      progress: (before + seg.seconds - remaining) / total,
      running: this.running,
      finished: this.#finished,
    };
  }

  start() {
    if (this.running || this.#finished) return;
    this.#endAt = this.#clock() + this.#remaining * 1000;
    this.#handle = setInterval(() => this.#tick(), 250);
    this.#cb.onTick?.(this.snapshot);
  }

  pause() {
    if (!this.running) return;
    this.#remaining = Math.max(0, (this.#endAt - this.#clock()) / 1000);
    this.#stop();
    this.#cb.onTick?.(this.snapshot);
  }

  reset() {
    this.#stop();
    this.#index = 0;
    this.#remaining = this.#segments[0].seconds;
    this.#finished = false;
  }

  #stop() {
    clearInterval(this.#handle);
    this.#handle = null;
  }

  #tick() {
    if (this.#endAt - this.#clock() <= 0) {
      if (this.#index + 1 >= this.#segments.length) {
        this.#stop();
        this.#remaining = 0;
        this.#finished = true;
        this.#cb.onFinish?.();
      } else {
        this.#index += 1;
        this.#endAt = this.#clock() + this.#segments[this.#index].seconds * 1000;
        this.#cb.onSegment?.(this.snapshot);
      }
    }
    this.#cb.onTick?.(this.snapshot);
  }
}
