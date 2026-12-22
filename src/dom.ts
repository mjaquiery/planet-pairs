type Attrs = Record<string, string | number | boolean | undefined>;

/** Tiny element builder: h('div', { class: 'x' }, child, 'text'). */
export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs: Attrs = {},
  ...children: (Node | string)[]
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === false) continue;
    el.setAttribute(k, v === true ? '' : String(v));
  }
  el.append(...children);
  return el;
}

export function html(markup: string): HTMLElement {
  const t = document.createElement('template');
  t.innerHTML = markup.trim();
  return t.content.firstElementChild as HTMLElement;
}

export const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export const reducedMotion = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Fire on a single, primary touch/click. Toddlers press with whole hands,
 * so extra simultaneous pointers are ignored.
 */
export function onTap(el: HTMLElement, fn: (e: PointerEvent) => void): void {
  el.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button > 0) return;
    e.preventDefault();
    fn(e);
  });
  // Keyboard activation (Enter/Space) arrives as a click with no pointer.
  el.addEventListener('click', (e) => {
    if (e.detail === 0) fn(e as PointerEvent);
  });
}

/** How far (px) a finger may drift before a press counts as a scroll. */
const PRESS_SLOP = 10;

/**
 * Fire when a finger lifts without having moved, as menu buttons need:
 * a swipe that starts on a button scrolls the menu instead of choosing it.
 * Game cards keep onTap, which answers at once.
 */
export function onPress(el: HTMLElement, fn: (e: Event) => void): void {
  let start: { id: number; x: number; y: number } | null = null;
  el.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button > 0) return;
    start = { id: e.pointerId, x: e.clientX, y: e.clientY };
  });
  el.addEventListener('pointermove', (e) => {
    if (start?.id === e.pointerId && Math.hypot(e.clientX - start.x, e.clientY - start.y) > PRESS_SLOP) {
      start = null;
    }
  });
  const cancel = () => (start = null);
  el.addEventListener('pointercancel', cancel);
  el.addEventListener('pointerleave', cancel);
  el.addEventListener('pointerup', (e) => {
    if (start?.id !== e.pointerId) return;
    start = null;
    e.preventDefault();
    fn(e);
  });
  el.addEventListener('click', (e) => {
    if (e.detail === 0) fn(e);
  });
}

/**
 * Set the largest font size (up to `max` px) at which `text` fits inside
 * `box`, wrapping between words but never inside one.
 */
export function fitText(text: HTMLElement, box: HTMLElement, max: number): void {
  const fits = (size: number) => {
    text.style.fontSize = `${size}px`;
    return text.scrollWidth <= box.clientWidth && text.offsetHeight <= box.clientHeight;
  };
  let lo = 6;
  let hi = Math.max(lo, Math.floor(max));
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    if (fits(mid)) lo = mid;
    else hi = mid - 1;
  }
  text.style.fontSize = `${lo}px`;
}
