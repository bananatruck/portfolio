// KESH cursor: a small glass dot, in the manner of the iPadOS pointer.
//   idle    a translucent dot that follows the pointer
//   hover   over a control it lets go of the pointer and becomes a square-cornered highlight
//           around that control; over a large clickable area it only grows a little
//   text    a thin bar over text fields
//   press   it tightens
// One fixed element, one style write per frame. It inverts whatever is under it, so it shows on paper and on ink alike.
(() => {
  if (window.__keshCursor || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  window.__keshCursor = true;

  const CLICKABLE = 'a[href], button:not(:disabled), [role="button"], [role="tab"], [role="menuitem"], [role="switch"], summary, label[for], select, input[type="range"], input[type="checkbox"], input[type="radio"], .cursor-pointer, [data-app]';
  const TEXT = 'input:not([type="range"]):not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]), textarea, [contenteditable="true"]';
  const DOT = 14, BIG = 30, MAX_W = 340, MAX_H = 76;

  const style = document.createElement('style');
  style.textContent = `
html.kc-on, html.kc-on * { cursor: none !important; }
.kc { position: fixed; left: 0; top: 0; z-index: 2147483647; pointer-events: none; box-sizing: border-box;
  width: ${DOT}px; height: ${DOT}px; border-radius: 999px; opacity: 0; will-change: transform, width, height;
  /* White in difference mode: dark on paper, light on ink, so it reads on every surface. */
  mix-blend-mode: difference; background: rgba(255,255,255,.92); border: 1px solid transparent;
  transition: opacity .15s, width .18s cubic-bezier(.2,.9,.3,1), height .18s cubic-bezier(.2,.9,.3,1), border-radius .18s, background-color .18s, border-color .18s; }
.kc.is-on { opacity: 1; }
.kc.is-snap { transition: opacity .15s, transform .16s cubic-bezier(.2,.9,.3,1), width .18s cubic-bezier(.2,.9,.3,1), height .18s cubic-bezier(.2,.9,.3,1), border-radius .18s, background-color .18s, border-color .18s;
  background: rgba(255,255,255,.16); border-color: rgba(255,255,255,.55); }
.kc.is-big { background: rgba(255,255,255,.2); border-color: rgba(255,255,255,.6); }
.kc.is-text { border-radius: 0; background: rgba(255,255,255,.92); border-color: transparent; }
.kc.is-down { background: rgba(255,255,255,.4); }
.kc.is-busy { animation: kc-busy 1s ease-in-out infinite; }
@keyframes kc-busy { 50% { opacity: .35; } }
@media (prefers-reduced-motion: reduce) { .kc, .kc.is-snap { transition: opacity .15s; } .kc.is-busy { animation: none; } }
`;
  document.head.append(style);

  const el = document.createElement('div');
  el.className = 'kc';
  el.setAttribute('aria-hidden', 'true');
  (document.body || document.documentElement).append(el);
  document.documentElement.classList.add('kc-on');

  let x = -100, y = -100, target = null, text = false, down = false, frame = 0;

  const paint = () => {
    frame = 0;
    let w = DOT, h = DOT, cx = x, cy = y, radius = 999, snap = false, big = false;
    if (text) { w = 2; h = 22; radius = 0; }
    else if (target && target.isConnected) {
      const r = target.getBoundingClientRect();
      if (r.width && r.width <= MAX_W && r.height <= MAX_H) {
        // Let go of the pointer and wrap the control, leaning a little toward where the pointer is.
        snap = true;
        w = r.width + 12; h = r.height + 8; radius = 0;
        cx = r.left + r.width / 2 + (x - (r.left + r.width / 2)) * 0.1;
        cy = r.top + r.height / 2 + (y - (r.top + r.height / 2)) * 0.1;
      } else { big = true; w = h = BIG; }
    }
    if (down) { w -= snap ? 4 : 3; h -= snap ? 4 : 3; }
    el.classList.toggle('is-snap', snap);
    el.classList.toggle('is-big', big);
    el.classList.toggle('is-text', text);
    el.classList.toggle('is-down', down);
    el.style.width = w + 'px';
    el.style.height = h + 'px';
    el.style.borderRadius = radius + 'px';
    el.style.transform = `translate3d(${cx - w / 2}px, ${cy - h / 2}px, 0)`;
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
  const setBusy = on => el.classList.toggle('is-busy', on);

  addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    x = e.clientX; y = e.clientY;
    el.classList.add('is-on');
    schedule();
  }, { passive: true });
  addEventListener('pointerover', e => {
    const t = e.target instanceof Element ? e.target : null;
    text = !!t?.closest(TEXT);
    target = text ? null : t?.closest(CLICKABLE) || null;
    schedule();
  }, { passive: true });
  addEventListener('pointerdown', () => { down = true; schedule(); }, { passive: true });
  addEventListener('pointerup', () => { down = false; schedule(); }, { passive: true });
  addEventListener('scroll', schedule, { passive: true, capture: true });
  addEventListener('resize', schedule, { passive: true });
  document.addEventListener('pointerout', e => { if (!e.relatedTarget) el.classList.remove('is-on'); });
  addEventListener('blur', () => el.classList.remove('is-on'));

  // A same-origin link click breathes until the next page takes over.
  document.addEventListener('click', e => {
    const a = e.target instanceof Element ? e.target.closest('a[href]') : null;
    if (!a || a.target === '_blank' || a.hasAttribute('download') || e.metaKey || e.ctrlKey || e.shiftKey) return;
    try {
      const url = new URL(a.href, location.href);
      if (url.origin === location.origin && url.pathname !== location.pathname) { setBusy(true); setTimeout(() => setBusy(false), 1500); }
    } catch { /* not a URL */ }
  });
  addEventListener('popstate', () => setBusy(false));
  addEventListener('pageshow', () => setBusy(false));

  // The fullscreen element is the only thing painted, so the cursor has to live inside it.
  document.addEventListener('fullscreenchange', () => (document.fullscreenElement || document.body).append(el));
})();
