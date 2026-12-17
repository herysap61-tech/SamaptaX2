/**
 * Store minimal bergaya Redux: state tidak diubah langsung, setiap perubahan memicu subscriber.
 * @template T
 * @param {T} initial
 * @param {(state: T) => void} [persist] dipanggil setiap state berubah
 */
export function createStore(initial, persist) {
  let state = initial;
  const subscribers = new Set();
  return {
    get: () => state,
    /** @param {(prev: T) => T} update */
    set(update) {
      state = update(state);
      persist?.(state);
      subscribers.forEach((fn) => fn(state));
    },
    subscribe(fn) {
      subscribers.add(fn);
      return () => subscribers.delete(fn);
    },
  };
}
