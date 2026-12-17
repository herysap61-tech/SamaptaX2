/**
 * Pembuat elemen yang aman: teks selalu dimasukkan sebagai node teks, tidak pernah sebagai HTML,
 * sehingga data pengguna (mis. hasil impor) tidak bisa menyisipkan skrip.
 */
const SVG_NS = 'http://www.w3.org/2000/svg';

function build(el, props, children) {
  for (const [key, value] of Object.entries(props ?? {})) {
    if (value === null || value === undefined || value === false) continue;
    if (key.startsWith('on')) el.addEventListener(key.slice(2).toLowerCase(), value);
    else el.setAttribute(key, value === true ? '' : String(value));
  }
  el.append(...children.flat().filter((c) => c !== null && c !== undefined && c !== false));
  return el;
}

/** Elemen HTML. Event: onClick, onChange, onSubmit, dst. */
export const h = (tag, props, ...children) => build(document.createElement(tag), props, children);

/** Elemen SVG. */
export const s = (tag, props, ...children) => build(document.createElementNS(SVG_NS, tag), props, children);
