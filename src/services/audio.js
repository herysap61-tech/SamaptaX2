/** Isyarat bunyi dan getar. Gagal secara diam-diam bila peramban tidak mendukung. */
let ctx = null;

const ensure = () => (ctx ??= new (globalThis.AudioContext ?? globalThis.webkitAudioContext)());

/** Panggil dari event klik pengguna agar iOS mengizinkan audio. */
export function primeAudio() {
  try {
    ensure().resume?.();
  } catch {
    /* audio tidak tersedia */
  }
}

/** @param {'segment'|'finish'} kind */
export function cue(kind = 'segment') {
  const long = kind === 'finish';
  try {
    const osc = ensure().createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = long ? 1200 : 880;
    gain.gain.value = 0.2;
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + (long ? 0.5 : 0.15));
  } catch {
    /* abaikan */
  }
  try {
    navigator.vibrate?.(long ? 400 : 120);
  } catch {
    /* abaikan */
  }
}
