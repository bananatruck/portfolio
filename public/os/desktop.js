import { PROJECTS, PROFILE, SHELVES, PLAYLIST, CARTRIDGES } from './data.js';
import { h, link, player, musicApp, caseFile, interests, gameConsole, copyEmail, registerCommands, reduceMotion } from './shared.js';
import { scribbleApp, calculatorApp, monitorApp, monitorWidget, cameraApp, shortcutsApp, SHORTCUTS, notifier, lockScreen, bootSplash } from './desktop-extras.js';

// KESH_OS: a Linux desktop (KeshOS) in a macOS-inspired shell: a menu bar, a floating dock, a
// Launchpad-style launcher and widgets on a grid, in the site's paper and ink for everything but icons.
// Icons are the one place colour is free. One construction for every icon: a 56-unit rounded tile
// (radius 13 on a 64 grid) lit from the top (a vertical gradient, a soft sheen on the upper half and
// a faint light rim), one glyph with a one-unit shadow below it. All drawn here, nothing copied.
const W = '#fff';
const GLYPH = {
  exe: ['#3a3a38', '#0c0c0b', `<path d="M22 18v28M41 18L23.5 34M29 29.5L42 46" stroke="${W}" stroke-width="5.5" stroke-linecap="round" fill="none"/><rect x="45" y="40" width="6" height="6" fill="${W}"/>`],
  term: ['#24332b', '#0a120d', '<path d="M20 23l9.5 9L20 41M33 42h12" stroke="#8ff0b8" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'],
  folder: ['#6cbcff', '#2a7de1', `<path d="M12 22.5a4.5 4.5 0 014.5-4.5h9.2a4.4 4.4 0 013.1 1.3l2.4 2.4a4.4 4.4 0 003.1 1.3h12.2a4.5 4.5 0 014.5 4.5V40H12z" fill="${W}" fill-opacity=".72"/><rect x="12" y="27" width="40" height="19.5" rx="4.5" fill="${W}"/>`],
  ink: ['#ff7aaa', '#d6336c', `<rect x="15" y="19" width="7.5" height="25" rx="1.8" fill="${W}"/><rect x="25" y="15" width="7.5" height="29" rx="1.8" fill="${W}" fill-opacity=".86"/><rect x="36" y="19" width="7.5" height="25" rx="1.8" fill="${W}" transform="rotate(-15 39.75 44)"/><path d="M12 47.5h40" stroke="${W}" stroke-width="4" stroke-linecap="round"/>`],
  game: ['#a88cff', '#5b3fd6', `<rect x="10" y="20" width="44" height="26" rx="9" fill="${W}"/><rect x="22.5" y="25" width="19" height="14" rx="2.5" fill="#4a31b8"/><path d="M13.5 33h6M16.5 30v6" stroke="#4a31b8" stroke-width="2.6" stroke-linecap="round"/><circle cx="46" cy="31" r="2.2" fill="#4a31b8"/><circle cx="49.5" cy="36" r="2.2" fill="#4a31b8"/>`],
  music: ['#ff7f72', '#e0383e', `<circle cx="32" cy="32" r="17" fill="${W}"/><circle cx="32" cy="32" r="12" fill="none" stroke="#e0383e" stroke-opacity=".22" stroke-width="1.2"/><circle cx="32" cy="32" r="6" fill="#e0383e"/><circle cx="32" cy="32" r="1.8" fill="${W}"/>`],
  mail: ['#45d6c4', '#12867a', `<rect x="13" y="19" width="38" height="26" rx="4.5" fill="${W}"/><path d="M16 23l16 12 16-12" stroke="#12867a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`],
  pdf: ['#fbfaf5', '#dedad0', '<path d="M21 14h15l9 9v26a2 2 0 01-2 2H21a2 2 0 01-2-2V16a2 2 0 012-2z" fill="#fff" stroke="#2b2b2a" stroke-width="3" stroke-linejoin="round"/><path d="M36 14v9h9" fill="none" stroke="#2b2b2a" stroke-width="3" stroke-linejoin="round"/><path d="M25 30h14M25 36h14M25 42h9" stroke="#2b2b2a" stroke-width="3" stroke-linecap="round"/>', true],
  case: ['#f6cd7a', '#d99a2b', `<rect x="17" y="16" width="30" height="35" rx="4" fill="${W}"/><rect x="25" y="12" width="14" height="8" rx="2.5" fill="#8a5a12"/><path d="M23 30h18M23 36h18M23 42h11" stroke="#c98a22" stroke-width="3" stroke-linecap="round"/>`],
  gear: ['#9aa1ab', '#59606a', `<path d="M15 22h34M15 32h34M15 42h34" stroke="${W}" stroke-opacity=".75" stroke-width="3.5" stroke-linecap="round"/><circle cx="39" cy="22" r="5" fill="${W}"/><circle cx="24" cy="32" r="5" fill="${W}"/><circle cx="34" cy="42" r="5" fill="${W}"/>`],
  image: ['#7ad8ff', '#2f8fd8', `<circle cx="41" cy="22" r="5" fill="${W}"/><path d="M11 47l14-17 9 10.5 6-6.5 13 13z" fill="${W}"/>`],
  research: ['#7f8bff', '#3940c9', `<circle cx="28.5" cy="28.5" r="11" fill="none" stroke="${W}" stroke-width="5"/><path d="M37 37l10 10" stroke="${W}" stroke-width="6" stroke-linecap="round"/>`],
  blog: ['#bfe86a', '#5f9e22', `<path d="M16 20h26M16 28h26M16 36h14" stroke="${W}" stroke-width="4" stroke-linecap="round"/><path d="M33 47l14-14 4.5 4.5-14 14H33z" fill="${W}"/>`],
  grid: ['#5b5d63', '#26272b', ['#ff7f72', '#f6cd7a', '#bfe86a', '#45d6c4', '#6cbcff', '#a88cff', '#ff7aaa', '#fbfaf5', '#8ff0b8'].map((c, i) => `<rect x="${14.5 + (i % 3) * 13}" y="${14.5 + Math.floor(i / 3) * 13}" width="9" height="9" rx="2.5" fill="${c}"/>`).join('')],
  github: ['#3a4048', '#16191d', `<path transform="scale(4)" fill="${W}" d="M8 3a5 5 0 00-1.6 9.7c.3 0 .4-.1.4-.3v-1c-1.4.3-1.7-.6-1.7-.6-.2-.6-.6-.8-.6-.8-.5-.3 0-.3 0-.3.5 0 .8.5.8.5.4.8 1.2.6 1.5.4 0-.3.2-.6.3-.7-1.1-.1-2.3-.6-2.3-2.5 0-.6.2-1 .5-1.4 0-.1-.2-.7.1-1.4 0 0 .4-.1 1.4.5a4.8 4.8 0 012.6 0c1-.6 1.4-.5 1.4-.5.3.7.1 1.3.1 1.4.3.4.5.8.5 1.4 0 1.9-1.2 2.4-2.3 2.5.2.2.3.5.3 1v1.5c0 .2.1.3.4.3A5 5 0 008 3z"/>`],
  linkedin: ['#2a86e0', '#0a5cad', `<path transform="scale(4)" fill="${W}" d="M4 7h2v5H4zM5 4.2a1.1 1.1 0 110 2.2 1.1 1.1 0 010-2.2zM7.5 7h1.9v.7c.3-.5.9-.9 1.8-.9 1.5 0 1.8 1 1.8 2.2V12h-2V9.4c0-.6 0-1.3-.8-1.3s-.9.6-.9 1.3V12h-1.8z"/>`],
  scribble: ['#fff1a8', '#f4cf4a', '<path d="M16 46c6-12 12-20 18-16s-4 12 2 14S46 36 48 18" stroke="#2b2b2a" stroke-width="4" stroke-linecap="round" fill="none"/>', true],
  calc: ['#ffa64d', '#ec6b12', `<path d="M24 18v12M18 24h12M34 24h12M19.8 35.8l8.4 8.4M28.2 35.8l-8.4 8.4M34 37.5h12M34 42.5h12" stroke="${W}" stroke-width="4" stroke-linecap="round"/>`],
  monitor: ['#25486f', '#0c1a2c', `<path d="M15 24h34M15 33h34" stroke="${W}" stroke-opacity=".16" stroke-width="1.5"/><path d="M14 40l8-6 7 5 9-14 7 8 5-4" stroke="#6ff5c0" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M14 47h36" stroke="${W}" stroke-opacity=".5" stroke-width="2.5" stroke-linecap="round"/>`],
  camera: ['#cf72e6', '#8a2fb0', `<path d="M24.5 22l3-5h9l3 5z" fill="${W}"/><rect x="12" y="21" width="40" height="27" rx="6" fill="${W}"/><circle cx="32" cy="34.5" r="8.5" fill="#6a2088"/><circle cx="32" cy="34.5" r="4" fill="${W}" fill-opacity=".4"/><circle cx="45.5" cy="27" r="2" fill="#6a2088"/>`],
  keys: ['#f0f0f3', '#c6c6cf', '<rect x="11" y="21" width="42" height="24" rx="4.5" fill="#fff" stroke="#3a3a40" stroke-width="3"/><g fill="#3a3a40"><circle cx="18.5" cy="28" r="1.9"/><circle cx="25" cy="28" r="1.9"/><circle cx="31.5" cy="28" r="1.9"/><circle cx="38" cy="28" r="1.9"/><circle cx="44.5" cy="28" r="1.9"/><circle cx="21.5" cy="34" r="1.9"/><circle cx="28" cy="34" r="1.9"/><circle cx="34.5" cy="34" r="1.9"/><circle cx="41" cy="34" r="1.9"/></g><path d="M25 39.5h14" stroke="#3a3a40" stroke-width="3" stroke-linecap="round"/>', true],
  lock: ['#4d535c', '#1e2227', `<path d="M24 30v-5a8 8 0 0116 0v5" stroke="${W}" stroke-width="4.5" fill="none"/><rect x="18" y="29" width="28" height="21" rx="4.5" fill="${W}"/><circle cx="32" cy="38.5" r="2.8" fill="#1e2227"/><path d="M32 39v5" stroke="#1e2227" stroke-width="2.6" stroke-linecap="round"/>`]
};
// Gradients, the sheen and the glyph shadow live once in a rendered (zero-size) defs block.
const ICON_DEFS = `<svg class="os-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>${Object.entries(GLYPH).map(([k, [a, b]]) => `<linearGradient id="kg-${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join('')}<linearGradient id="k-sheen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient><filter id="k-depth" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="1" stdDeviation=".7" flood-color="#000" flood-opacity=".28"/></filter></defs></svg>`;
const ICON = Object.fromEntries(Object.entries(GLYPH).map(([k, [, , glyph, light]]) => [k,
  `<svg viewBox="0 0 64 64"><rect x="4" y="4" width="56" height="56" rx="13" fill="url(#kg-${k})"/><rect x="4" y="4" width="56" height="56" rx="13" fill="url(#k-sheen)"/><rect x="4.5" y="4.5" width="55" height="55" rx="12.5" fill="none" stroke="${light ? '#000' : '#fff'}" stroke-opacity="${light ? '.1' : '.16'}"/><g filter="url(#k-depth)">${glyph}</g></svg>`]));
const icon = (k, cls = 'ic') => h('span', { class: cls, 'aria-hidden': 'true', html: ICON[k] });

const SOCIALS = [['github', 'GitHub', PROFILE.github], ['linkedin', 'LinkedIn', PROFILE.linkedin]];
// The real site's pages, opened inside windows. Served from the site itself (/os) they are
// same-origin paths; a host page elsewhere can point them at the site with window.KESH_SITE.
const SITE = window.KESH_SITE ?? '';
// Wallpapers are shown in black and white whatever the source. To add one, drop a grayscale webp in
// assets/ and a 360px-wide copy in assets/thumbs/ (Settings shows the thumbs), then add a line here.
const WALLPAPERS = [
  ['Summit night', 'wall-summit-night.webp'], ['Avalanche', 'wall-avalanche.webp'], ['Eclipse', 'wall-eclipse.webp'],
  ['Ink peaks', 'wall-ink-peaks.webp'], ['Crows', 'wall-crows.webp'], ['Contact', 'contact.webp', '/images/contact.webp']
].map(([name, file, full]) => [name, full || `./assets/${file}`, `./assets/thumbs/${file}`]);
const ACCENTS = [['Emerald', '#15ca91'], ['Spice', '#ff9a3c'], ['Ice', '#7cc4ff'], ['Rose', '#ff5c8a'], ['Violet', '#a58bff'], ['Mono', '#e8e8e2']];
// Theme presets pair an accent with a wallpaper, in the spirit of Omarchy's theme switcher.
const THEMES = [['Terminal', 0, 0], ['Dune', 1, 4], ['Glacier', 2, 1], ['Neon', 3, 2], ['Ultraviolet', 4, 5], ['Paper', 5, 3]];
// The site cursor lives outside the desktop, so the accent is mirrored onto <html> while the desktop shows.
const cursorAccent = c => (c ? document.documentElement.style.setProperty('--kc-accent', c) : document.documentElement.style.removeProperty('--kc-accent'));

function loadSettings() {
  const base = { wallpaper: 0, accent: 5, widgets: true, icons: true, clock24: false, seconds: false, brightness: 100, night: false, wifi: true, dnd: false, motion: true, dock: 'm' };
  try { return { ...base, ...JSON.parse(localStorage.getItem('kesh_os:settings') || '{}') }; } catch { return base; }
}

export function initDesktop(stage) {
  const mobile = () => matchMedia('(max-width: 760px)').matches;
  const settings = loadSettings();
  const save = () => { try { localStorage.setItem('kesh_os:settings', JSON.stringify(settings)); } catch {} };
  let z = 20, focusedKey = null;
  const bootedAt = Date.now();
  const wins = new Map();
  const listeners = new Set();
  const onSettings = fn => { listeners.add(fn); fn(); };
  const setSetting = (k, v) => { settings[k] = v; save(); listeners.forEach(fn => fn()); };

  /* ---------- shell ---------- */
  const wall = h('div', { class: 'os-wall', 'aria-hidden': 'true' });
  const iconsEl = h('nav', { class: 'os-icons', 'aria-label': 'Desktop icons' });
  const widgets = h('aside', { class: 'os-widgets', 'aria-label': 'Widgets' });
  const layer = h('div', { class: 'os-layer' });
  const snapGhost = h('div', { class: 'os-snap', hidden: true });
  const clockBtn = h('button', { type: 'button', class: 'tb-clock', 'aria-label': 'Calendar' });
  const statusBtn = h('button', { type: 'button', class: 'tb-status', 'aria-label': 'System menu', html: '<i class="st-net"><b></b><b></b><b></b><b></b></i><i class="st-vol"></i><i class="st-sun"></i><span class="st-batt"><em></em></span><span class="st-pct"></span>' });
  // The system mark: the boot screen's K and square dot. It opens the system menu.
  const launcherBtn = h('button', { type: 'button', class: 'tb-logo', title: 'KeshOS', 'aria-label': 'System menu', 'aria-haspopup': 'menu' }, 'K', h('i'));
  const appName = h('b', { class: 'tb-app' }, 'Desktop');
  const nowEl = h('span', { class: 'tb-now' });
  // Full screen puts the desktop, wallpaper and all, on the whole display.
  const fsBtn = h('button', { type: 'button', class: 'tb-fs', title: 'Full screen', 'aria-label': 'Full screen', onclick: e => { e.stopPropagation(); toggleFullscreen(); } });
  const toggleFullscreen = () => (document.fullscreenElement ? document.exitFullscreen() : stage.requestFullscreen?.())?.catch?.(() => {});
  document.addEventListener('fullscreenchange', () => fsBtn.classList.toggle('is-on', document.fullscreenElement === stage));
  const topbar = h('header', { class: 'os-topbar' }, h('div', { class: 'tb-left' }, launcherBtn, appName), h('div', { class: 'tb-right' }, nowEl, fsBtn, statusBtn, clockBtn));
  const dockApps = h('div', { class: 'dk-apps' });
  const dockRunning = h('div', { class: 'dk-apps' });
  const dockSep = h('i', { class: 'dk-sep', hidden: true });
  const gridBtn = h('button', { type: 'button', class: 'dk-item', title: 'Apps', 'aria-label': 'Apps', 'data-cursor': 'self' }, icon('grid'));
  const dock = h('footer', { class: 'os-dock' }, dockApps, dockSep, dockRunning, h('i', { class: 'dk-sep' }), gridBtn);
  const appGrid = h('div', { class: 'os-start', hidden: true, role: 'menu' });
  const flyout = h('div', { class: 'os-flyout', hidden: true });
  const ctxMenu = h('div', { class: 'os-ctx', hidden: true, role: 'menu' });
  const boot = h('div', { class: 'os-boot', 'aria-hidden': 'true' });
  const shade = h('div', { class: 'os-shade', 'aria-hidden': 'true' });
  stage.insertAdjacentHTML('afterbegin', ICON_DEFS);
  stage.append(wall, iconsEl, widgets, layer, snapGhost, appGrid, flyout, ctxMenu, topbar, dock, shade, boot);

  onSettings(() => {
    wall.style.backgroundImage = `url("${WALLPAPERS[settings.wallpaper % WALLPAPERS.length][1]}")`;
    stage.style.setProperty('--accent', ACCENTS[settings.accent % ACCENTS.length][1]);
    if (!stage.hidden) cursorAccent(ACCENTS[settings.accent % ACCENTS.length][1]);
    widgets.hidden = !settings.widgets;
    iconsEl.hidden = !settings.icons;
    stage.dataset.dock = settings.dock;
    stage.classList.toggle('no-motion', !settings.motion);
    shade.style.background = `rgba(0,0,0,${(100 - settings.brightness) / 100 * .7})`;
    stage.classList.toggle('is-night', settings.night);
    statusBtn.classList.toggle('is-offline', !settings.wifi);
  });

  /* ---------- apps ---------- */
  const APPS = {
    about: { title: 'PROJECT.EXE', icon: 'exe', w: 760, h: 430, build: aboutApp },
    files: { title: 'Files', icon: 'folder', w: 820, h: 520, build: () => filesApp() },
    terminal: { title: 'Terminal', icon: 'term', w: 620, h: 380, build: terminalApp },
    interests: { title: 'Elsewhere', icon: 'ink', w: 860, h: 640, build: () => interests() },
    arcade: { title: 'KESH_BOY', icon: 'game', w: 780, h: 600, build: () => arcadeApp() },
    music: { title: 'Music', icon: 'music', w: 420, h: 560, build: () => musicApp() },
    settings: { title: 'Settings', icon: 'gear', w: 680, h: 500, build: settingsApp },
    research: { title: 'Research', icon: 'research', w: 960, h: 680, build: () => pageApp('/research', 'Research') },
    blog: { title: 'Blog / ROM hacks', icon: 'blog', w: 920, h: 680, build: () => pageApp('/blog/pokemon-rom-hacks', 'Pokemon ROM hacks') },
    resume: { title: 'Resume.pdf', icon: 'pdf', w: 680, h: 640, build: resumeApp },
    scribble: { title: 'Scribble', icon: 'scribble', w: 760, h: 540, build: () => scribbleApp() },
    calc: { title: 'Calculator', icon: 'calc', w: 300, h: 440, build: () => calculatorApp() },
    monitor: { title: 'System Monitor', icon: 'monitor', w: 760, h: 600, build: () => monitorApp({ bootedAt, windowCount: () => wins.size, windows: () => [...wins].map(([k, w]) => ({ title: w.el.querySelector('.win-title').textContent, kind: k.startsWith('case:') ? 'case file' : 'app', openedAt: w.openedAt })) }) },
    camera: { title: 'Camera', icon: 'camera', w: 720, h: 640, build: () => cameraApp({ sticker: '/garchomp.gif' }) },
    shortcuts: { title: 'Keyboard Shortcuts', icon: 'keys', w: 420, h: 440, build: shortcutsApp },
    contact: { title: 'Mail', icon: 'mail', w: 520, h: 470, build: contactApp }
  };
  for (const p of Object.values(PROJECTS)) APPS[`case:${p.key}`] = { title: p.title, icon: 'case', w: 920, h: 640, build: () => caseFile(p.key, { onNext: k => openApp(`case:${k}`) }) };
  const PINNED = ['files', 'terminal', 'interests', 'arcade', 'music', 'scribble', 'settings'];

  const DESK = [['about', 'PROJECT.EXE'], ['files', 'Projects'], ['research', 'Research'], ['blog', 'Blog'], ['terminal', 'Terminal'], ['interests', 'Elsewhere'], ['arcade', 'KESH_BOY'], ['music', 'Music'], ['scribble', 'Scribble'], ['calc', 'Calculator'], ['monitor', 'Monitor'], ['camera', 'Camera'], ['resume', 'Resume.pdf'], ['settings', 'Settings']];
  for (const [key, label] of DESK) iconsEl.append(h('button', { type: 'button', class: 'os-icon', 'data-app': key }, icon(APPS[key].icon, 'os-glyph'), h('span', {}, label)));
  for (const [key, label, url] of SOCIALS) iconsEl.append(h('a', { class: 'os-icon', href: url, target: '_blank', rel: 'noopener noreferrer', title: `${label} (opens in a new tab)` }, icon(key, 'os-glyph'), h('span', {}, label)));
  iconsEl.append(h('button', { type: 'button', class: 'os-icon', 'data-app': 'contact' }, icon('mail', 'os-glyph'), h('span', {}, 'Email')));

  // Dock items keep the cursor small (data-cursor="self"): the item answers with a short lift instead.
  const dockItem = key => h('button', { type: 'button', class: 'dk-item', 'data-cursor': 'self', 'data-app': key, title: APPS[key].title, 'aria-label': APPS[key].title, onclick: () => dockClick(key) }, icon(APPS[key].icon), h('i', { class: 'dk-dot' }));
  for (const key of PINNED) dockApps.append(dockItem(key));
  function renderDock() {
    for (const b of stage.querySelectorAll('.dk-item[data-app]')) {
      const w = wins.get(b.dataset.app);
      b.classList.toggle('is-running', !!w);
      b.classList.toggle('is-focused', b.dataset.app === focusedKey && !!w && !w.el.classList.contains('is-min'));
    }
    const extra = [...wins.keys()].filter(k => !PINNED.includes(k));
    dockRunning.replaceChildren(...extra.map(dockItem));
    dockSep.hidden = !extra.length;
    if (extra.length) renderDockRunning();
    renameBar();
  }
  function renderDockRunning() { for (const b of dockRunning.children) { b.classList.add('is-running'); b.classList.toggle('is-focused', b.dataset.app === focusedKey); } }
  function dockClick(key) {
    const w = wins.get(key);
    if (!w) return openApp(key);
    if (focusedKey === key && !w.el.classList.contains('is-min')) minimize(key); else { w.el.classList.remove('is-min'); focus(key); }
  }

  /* ---------- window manager ---------- */
  const area = () => layer.getBoundingClientRect();
  function openApp(key, opts = {}) {
    const app = APPS[key];
    if (!app) return;
    closeMenus();
    if (wins.has(key)) { const w = wins.get(key); w.el.classList.remove('is-min'); focus(key); return w; }
    const body = h('div', { class: 'win-body' });
    const light = (act, label) => h('button', { type: 'button', class: `tl tl-${act}`, 'data-act': act, 'aria-label': label });
    const bar = h('div', { class: 'win-bar' }, h('span', { class: 'win-lights' }, light('close', 'Close'), light('min', 'Minimize'), light('max', 'Maximize')), h('span', { class: 'win-title' }, opts.title || app.title));
    const el = h('section', { class: 'os-window', 'data-app': key, role: 'dialog', 'aria-label': app.title }, bar, body,
      ...['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'].map(d => h('i', { class: `rz rz-${d}`, 'data-dir': d })));
    const a = area();
    const w = Math.min(app.w, a.width - 30), ht = Math.min(app.h, a.height - 30), n = wins.size;
    Object.assign(el.style, { width: `${w}px`, height: `${ht}px`, left: `${Math.max(8, Math.min(a.width - w - 8, (a.width - w) / 2 - 60 + n * 30))}px`, top: `${Math.max(8, Math.min(a.height - ht - 8, (a.height - ht) / 2 - 30 + n * 26))}px` });
    const content = (opts.build || app.build)(el);
    body.append(content.el || content);
    layer.append(el);
    const rec = { el, content, prev: null, openedAt: Date.now() };
    wins.set(key, rec);
    el.addEventListener('pointerdown', () => focus(key));
    bar.addEventListener('dblclick', e => { if (!e.target.closest('button')) toggleMax(key); });
    bar.querySelector('[data-act="close"]').addEventListener('click', () => closeApp(key));
    bar.querySelector('[data-act="min"]').addEventListener('click', e => { e.stopPropagation(); minimize(key); });
    bar.querySelector('[data-act="max"]').addEventListener('click', () => toggleMax(key));
    makeDraggable(rec, bar);
    for (const handle of el.querySelectorAll('.rz')) makeResizable(rec, handle);
    if (opts.max || mobile()) toggleMax(key, true);
    focus(key);
    return rec;
  }
  function focus(key) {
    focusedKey = key;
    for (const [k, w] of wins) { w.el.classList.toggle('is-focused', k === key); if (k === key) w.el.style.zIndex = ++z; }
    renderDock();
  }
  // The menu bar names the focused app, as macOS does; the desktop itself when nothing is focused.
  const renameBar = () => { const w = focusedKey && wins.get(focusedKey); appName.textContent = w ? w.el.querySelector('.win-title').textContent : 'Desktop'; };
  function minimize(key) {
    wins.get(key).el.classList.add('is-min');
    if (focusedKey === key) focusedKey = null;
    renderDock();
  }
  function closeApp(key) {
    const w = wins.get(key);
    if (!w) return;
    wins.delete(key);
    w.content.destroy?.();
    w.el.classList.add('is-closing');
    setTimeout(() => w.el.remove(), reduceMotion ? 0 : 160);
    if (focusedKey === key) focusedKey = null;
    renderDock();
  }
  const setRect = (el, r) => Object.assign(el.style, { left: `${r.x}px`, top: `${r.y}px`, width: `${r.w}px`, height: `${r.h}px` });
  const rectOf = el => ({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
  function toggleMax(key, force) {
    const w = wins.get(key), maxed = w.el.classList.contains('is-max');
    if (maxed && !force) { w.el.classList.remove('is-max'); if (w.prev) setRect(w.el, w.prev); return; }
    if (!maxed) w.prev = rectOf(w.el);
    const a = area();
    w.el.classList.add('is-max');
    setRect(w.el, { x: 0, y: 0, w: a.width, h: a.height });
  }
  function snapZone(x, y, a) {
    if (y < 6) return { x: 0, y: 0, w: a.width, h: a.height, max: true };
    if (x < 6) return { x: 0, y: 0, w: a.width / 2, h: a.height };
    if (x > a.width - 6) return { x: a.width / 2, y: 0, w: a.width / 2, h: a.height };
    return null;
  }
  // Pointer moves are batched into one style write per frame.
  function onDrag(target, e, move, end) {
    target.setPointerCapture(e.pointerId);
    let last = null, raf = 0;
    const mv = ev => { last = ev; if (!raf) raf = requestAnimationFrame(() => { raf = 0; move(last); }); };
    const up = () => { cancelAnimationFrame(raf); if (last) move(last); target.removeEventListener('pointermove', mv); target.removeEventListener('pointerup', up); target.removeEventListener('pointercancel', up); end(); };
    target.addEventListener('pointermove', mv);
    target.addEventListener('pointerup', up);
    target.addEventListener('pointercancel', up);
  }
  function makeDraggable(rec, bar) {
    bar.addEventListener('pointerdown', e => {
      if (e.button !== 0 || e.target.closest('button') || mobile()) return;
      const a = area();
      let start = rectOf(rec.el), moved = false, zone = null;
      const sx = e.clientX, sy = e.clientY;
      onDrag(bar, e, ev => {
        const dx = ev.clientX - sx, dy = ev.clientY - sy;
        if (!moved && Math.hypot(dx, dy) < 4) return;
        if (!moved && rec.el.classList.contains('is-max')) {
          // Dragging a maximized window restores it under the cursor.
          rec.el.classList.remove('is-max');
          const w = rec.prev?.w || 640, hh = rec.prev?.h || 420;
          start = { x: ev.clientX - a.left - w / 2, y: 0, w, h: hh };
          setRect(rec.el, start);
        }
        moved = true;
        rec.el.classList.add('is-dragging');
        rec.el.style.left = `${Math.max(-start.w + 120, Math.min(a.width - 120, start.x + dx))}px`;
        rec.el.style.top = `${Math.max(0, Math.min(a.height - 32, start.y + dy))}px`;
        zone = snapZone(ev.clientX - a.left, ev.clientY - a.top, a);
        snapGhost.hidden = !zone;
        if (zone) setRect(snapGhost, zone);
      }, () => {
        rec.el.classList.remove('is-dragging');
        snapGhost.hidden = true;
        if (!zone) return;
        rec.prev = { ...start, x: rec.el.offsetLeft, y: rec.el.offsetTop };
        if (zone.max) toggleMax(rec.el.dataset.app, true); else setRect(rec.el, zone);
      });
    });
  }
  function makeResizable(rec, handle) {
    handle.addEventListener('pointerdown', e => {
      if (e.button !== 0 || mobile()) return;
      e.stopPropagation();
      rec.el.classList.remove('is-max');
      const dir = handle.dataset.dir, s = rectOf(rec.el), sx = e.clientX, sy = e.clientY;
      rec.el.classList.add('is-dragging');
      onDrag(handle, e, ev => {
        const dx = ev.clientX - sx, dy = ev.clientY - sy, r = { ...s };
        if (dir.includes('e')) r.w = Math.max(320, s.w + dx);
        if (dir.includes('s')) r.h = Math.max(220, s.h + dy);
        if (dir.includes('w')) { r.w = Math.max(320, s.w - dx); r.x = s.x + s.w - r.w; }
        if (dir.includes('n')) { r.h = Math.max(220, s.h - dy); r.y = Math.max(0, s.y + s.h - r.h); }
        setRect(rec.el, r);
      }, () => rec.el.classList.remove('is-dragging'));
    });
  }
  new ResizeObserver(() => { const a = area(); for (const w of wins.values()) if (w.el.classList.contains('is-max')) setRect(w.el, { x: 0, y: 0, w: a.width, h: a.height }); }).observe(layer);

  /* ---------- apps ---------- */
  function aboutApp() {
    return h('div', { class: 'app-about' },
      h('div', { class: 'app-about-art' }, h('img', { src: '/images/project-exe-hero.webp', alt: 'Pixel-art hands reaching through a computer window' })),
      h('div', { class: 'app-about-copy' },
        h('span', { class: 'app-kicker' }, h('i', { class: 'live-dot' }), ' SYSTEM ONLINE // RESEARCH ASSISTANT @ CSULB'),
        h('p', { class: 'app-hi' }, "HI, I'M"),
        h('h1', {}, 'KESHAV', h('span', {}, 'JINDAL'), h('i', { class: 'caret', 'aria-hidden': 'true' })),
        h('p', { class: 'app-role' }, 'FULL STACK ', h('b', {}, '+'), ' AI SYSTEMS ENGINEER'),
        h('dl', {}, [['LOC', 'Long Beach, CA'], ['OS', 'Arch Linux'], ['NOW', 'CS undergrad, CSULB']].map(([k, v]) => h('div', {}, h('dt', {}, k), h('dd', {}, v)))),
        h('div', { class: 'app-actions' },
          h('button', { type: 'button', class: 'btn btn-solid', onclick: () => openApp('files') }, 'OPEN PROJECTS →'),
          h('button', { type: 'button', class: 'btn', onclick: () => openApp('terminal') }, 'TERMINAL'))));
  }

  // Files: a small virtual filesystem with back/forward, a path bar and two views.
  function fsTree() {
    const projects = Object.values(PROJECTS).map(p => ({ name: `${p.key}/`, kind: 'dir', sub: p.kind.toLowerCase(), image: p.image, children: () => [
      { name: 'README.md', kind: 'doc', sub: 'case file', open: () => openApp(`case:${p.key}`) },
      p.image && { name: 'preview.webp', kind: 'image', sub: 'screenshot', image: p.image, open: () => viewImage(p.title, p.image) },
      p.url && { name: 'site.url', kind: 'link', sub: p.host, open: () => window.open(p.url, '_blank', 'noopener') },
      { name: 'source.url', kind: 'link', sub: 'github', open: () => window.open(p.source, '_blank', 'noopener') }
    ].filter(Boolean) }));
    const shelves = SHELVES.map(s => ({ name: `${s.key}/`, kind: 'dir', sub: `${s.items.length} items`, image: s.items[0].image, children: () => s.items.map(it => ({ name: it.title, kind: 'image', sub: it.sub, image: it.image, open: () => viewImage(it.title, it.image) })) }));
    return {
      home: { label: 'Home', icon: 'folder', items: () => [
        { name: 'projects/', kind: 'dir', sub: `${projects.length} folders`, go: 'projects' },
        { name: 'elsewhere/', kind: 'dir', sub: 'interests', go: 'elsewhere' },
        { name: 'media/', kind: 'dir', sub: 'music and games', go: 'media' },
        { name: 'documents/', kind: 'dir', sub: 'resume, mail', go: 'documents' }
      ] },
      projects: { label: 'Projects', icon: 'case', items: () => projects },
      elsewhere: { label: 'Elsewhere', icon: 'ink', items: () => [{ name: 'elsewhere.app', kind: 'app', sub: 'open the shelf', open: () => openApp('interests') }, ...shelves] },
      media: { label: 'Media', icon: 'music', items: () => [
        { name: 'playlist.m3u', kind: 'music', sub: `${PLAYLIST.length} tracks`, open: () => openApp('music') },
        { name: 'kesh_boy.exe', kind: 'game', sub: `${CARTRIDGES.length} cartridges`, open: () => openApp('arcade') }
      ] },
      documents: { label: 'Documents', icon: 'pdf', items: () => [
        { name: 'keshav-jindal-resume.pdf', kind: 'pdf', sub: 'one page', open: () => openApp('resume') },
        { name: 'contact.eml', kind: 'mail', sub: PROFILE.email, open: () => openApp('contact') }
      ] }
    };
  }
  function filesApp() {
    const tree = fsTree();
    const back = [], fwd = [];
    let here = { place: 'home', path: ['home'], items: tree.home.items }, view = 'grid', sel = null;
    const side = h('nav', { class: 'files-side' });
    const crumb = h('div', { class: 'files-crumb' });
    const main = h('div', { class: 'files-main' });
    const status = h('p', { class: 'files-status' });
    const search = h('input', { type: 'search', placeholder: 'Filter', 'aria-label': 'Filter files' });
    const bBack = h('button', { type: 'button', 'aria-label': 'Back', onclick: () => step(back, fwd) }, '‹');
    const bFwd = h('button', { type: 'button', 'aria-label': 'Forward', onclick: () => step(fwd, back) }, '›');
    const bView = h('button', { type: 'button', 'aria-label': 'Toggle view', onclick: () => { view = view === 'grid' ? 'list' : 'grid'; render(); } });
    const kindIcon = { dir: 'folder', doc: 'case', image: 'image', link: 'github', app: 'ink', music: 'music', game: 'game', pdf: 'pdf', mail: 'mail' };
    function go(next, push = true) { if (push) { back.push(here); fwd.length = 0; } here = next; sel = null; search.value = ''; render(); }
    function step(from, to) { if (!from.length) return; to.push(here); here = from.pop(); render(); }
    function openItem(it) {
      if (it.go) go({ place: it.go, path: ['home', it.go], items: tree[it.go].items });
      else if (it.kind === 'dir') go({ place: here.place, path: [...here.path, it.name.replace('/', '')], items: it.children });
      else it.open?.();
    }
    function render() {
      for (const b of side.children) b.classList.toggle('is-on', b.dataset.place === here.place && here.path.length <= 2);
      crumb.replaceChildren(...here.path.flatMap((seg, i) => [i ? h('em', {}, '/') : '', h('button', { type: 'button', onclick: () => { if (i === here.path.length - 1) return; const place = here.path[Math.min(i, 1)] || 'home'; go({ place: i === 0 ? 'home' : place, path: here.path.slice(0, i + 1), items: i === 0 ? tree.home.items : tree[place].items }); } }, i === 0 ? '~' : seg)]));
      bBack.disabled = !back.length; bFwd.disabled = !fwd.length;
      bView.textContent = view === 'grid' ? '☰' : '▦';
      const q = search.value.trim().toLowerCase();
      const items = here.items().filter(it => !q || it.name.toLowerCase().includes(q));
      main.className = `files-main is-${view}`;
      main.replaceChildren(...items.map(it => h('button', { type: 'button', class: `file${sel === it.name ? ' is-sel' : ''}`,
        onclick: e => { sel = it.name; main.querySelectorAll('.file').forEach(f => f.classList.toggle('is-sel', f === e.currentTarget)); status.textContent = `${it.name}  ${it.sub || ''}`; if (mobile()) openItem(it); },
        ondblclick: () => openItem(it), onkeydown: e => { if (e.key === 'Enter') openItem(it); } },
        it.image && view === 'grid' ? h('img', { src: it.image, alt: '', loading: 'lazy' }) : icon(kindIcon[it.kind] || 'folder', 'file-ic'),
        h('b', {}, it.name), h('span', {}, it.sub || ''))));
      status.textContent = `${items.length} item${items.length === 1 ? '' : 's'}`;
    }
    search.addEventListener('input', render);
    for (const [key, place] of Object.entries(tree)) side.append(h('button', { type: 'button', 'data-place': key, onclick: () => go({ place: key, path: key === 'home' ? ['home'] : ['home', key], items: place.items }) }, icon(place.icon), place.label));
    render();
    return h('div', { class: 'app-files' }, side, h('div', { class: 'files-pane' }, h('div', { class: 'files-bar' }, bBack, bFwd, crumb, search, bView), main, status));
  }
  function viewImage(title, src) {
    closeApp('viewer');
    APPS.viewer = { title, icon: 'image', w: 720, h: 520, build: () => h('div', { class: 'app-viewer' }, h('img', { src, alt: title })) };
    openApp('viewer');
  }

  function terminalApp() {
    const out = h('div', { class: 'app-term-log' });
    const inp = h('input', { type: 'text', autocomplete: 'off', spellcheck: 'false', 'aria-label': 'Terminal command' });
    const say = (text, cls) => out.append(h('p', { class: cls }, text));
    out.append(h('pre', { class: 'neofetch', html: `  ▄▄▄▄▄   <b>kesh</b>@kesh_os\n  █ ▸_█   ------------\n  █▄▄▄█   <b>role</b>   full stack + ai systems\n   ▀▀▀    <b>loc</b>    long beach, ca\n          <b>os</b>     arch linux\n          <b>repos</b>  ${Object.keys(PROJECTS).length} here, 9+ on github.com/bananatruck` }), h('p', { class: 'ok' }, 'Type help.'));
    const names = { projects: 'files', files: 'files', interests: 'interests', elsewhere: 'interests', music: 'music', games: 'arcade', emulator: 'arcade', pokemon: 'arcade', resume: 'resume', mail: 'contact', contact: 'contact', about: 'about', settings: 'settings', research: 'research', paper: 'research', blog: 'blog', romhacks: 'blog' };
    for (const k of Object.keys(PROJECTS)) names[k] = `case:${k}`;
    const form = h('form', { class: 'app-term-form', onsubmit: e => {
      e.preventDefault();
      const raw = inp.value.trim().toLowerCase(); inp.value = '';
      if (!raw) return;
      out.append(h('p', {}, h('span', {}, 'kesh@kesh_os'), ` ~ % ${raw}`));
      const [cmd, arg = ''] = raw.split(/\s+/, 2);
      const target = names[arg.replace(/\/$/, '')] || names[cmd];
      if (cmd === 'clear') out.replaceChildren();
      else if (cmd === 'help') say(`open <name> | ls | whoami | play | next | email | clear | shutdown. names: ${Object.keys(names).join(' ')}`, 'ok');
      else if (cmd === 'ls') say(Object.keys(PROJECTS).map(k => `${k}/`).join('  '), 'ok');
      else if (cmd === 'whoami') say('keshav jindal / full stack + ai systems engineer / research assistant @ csulb', 'ok');
      else if (cmd === 'play' || cmd === 'pause') { player.toggle(); say(player.playing ? `now playing: ${player.track.title} / ${player.track.artist}` : 'paused', 'ok'); }
      else if (cmd === 'next') { player.next(); say(`next: ${player.track.title}`, 'ok'); }
      else if (cmd === 'email') { copyEmail(); say('email copied', 'ok'); }
      else if (cmd === 'shutdown' || cmd === 'exit' || cmd === 'poweroff') { say('Shutting down...', 'ok'); setTimeout(shutdown, 300); }
      else if (target && (['open', 'cd', 'cat', 'run'].includes(cmd) || !arg)) { openApp(target); say(`opened ${APPS[target].title}`, 'ok'); }
      else say(`zsh: command not found: ${raw}. Type help.`);
      out.scrollTop = out.scrollHeight;
    } }, h('label', {}, h('span', {}, 'kesh@kesh_os'), ' ~ %'), inp);
    setTimeout(() => inp.focus({ preventScroll: true }), 60);
    return h('div', { class: 'app-term', onclick: e => { if (!e.target.closest('a,button')) inp.focus({ preventScroll: true }); } }, out, form);
  }

  function arcadeApp(cart) {
    const c = gameConsole({ cart });
    return { el: h('div', { class: 'arcade' }, c.el), destroy: () => c.destroy(), console: c };
  }

  function settingsApp() {
    const pane = h('div', { class: 'set-pane' });
    const row = (label, control, hint) => h('div', { class: 'set-row' }, h('div', {}, h('b', {}, label), hint && h('span', {}, hint)), control);
    const toggle = key => { const b = h('button', { type: 'button', class: 'set-toggle', role: 'switch', onclick: () => setSetting(key, !settings[key]) }); onSettings(() => b.setAttribute('aria-checked', String(!!settings[key]))); return b; };
    const slider = (key, min = 30, max = 100) => { const r = h('input', { type: 'range', min, max, value: settings[key], 'aria-label': key }); r.addEventListener('input', () => setSetting(key, Number(r.value))); return r; };
    const choice = (key, opts) => h('div', { class: 'set-seg' }, opts.map(([v, label]) => { const b = h('button', { type: 'button', onclick: () => setSetting(key, v) }, label); onSettings(() => b.classList.toggle('is-on', settings[key] === v)); return b; }));
    const vol = () => { const r = h('input', { type: 'range', min: 0, max: 100, value: Math.round(player.audio.volume * 100), 'aria-label': 'Volume' }); r.addEventListener('input', () => { player.audio.volume = r.value / 100; player.audio.muted = false; }); return r; };
    const info = () => [['Browser', navigator.userAgentData?.brands?.filter(b => !/Not/.test(b.brand)).map(b => b.brand).join(', ') || navigator.userAgent.split(' ').pop()],
      ['Platform', navigator.userAgentData?.platform || navigator.platform || 'not reported'], ['CPU threads', navigator.hardwareConcurrency || 'not reported'],
      ['Screen', `${screen.width} x ${screen.height}`], ['Uptime', `${Math.round((Date.now() - bootedAt) / 60000)} min`]];
    const pages = {
      Appearance: () => [
        h('p', { class: 'set-h' }, 'Themes'),
        h('div', { class: 'set-themes' }, THEMES.map(([name, acc, wp]) => { const b = h('button', { type: 'button', class: 'set-theme', style: `--c:${ACCENTS[acc][1]};background-image:url("${WALLPAPERS[wp][2]}")`, onclick: () => applyTheme(name) }, h('span', {}, name)); onSettings(() => b.classList.toggle('is-on', settings.accent === acc && settings.wallpaper === wp)); return b; })),
        h('p', { class: 'set-h' }, 'Wallpaper'),
        h('div', { class: 'set-walls' }, WALLPAPERS.map(([name, , thumb], i) => { const b = h('button', { type: 'button', class: 'set-wall', style: `background-image:url("${thumb}")`, onclick: () => setSetting('wallpaper', i) }, h('span', {}, name)); onSettings(() => b.classList.toggle('is-on', settings.wallpaper === i)); return b; })),
        h('p', { class: 'set-h' }, 'Accent'),
        h('div', { class: 'set-accents' }, ACCENTS.map(([name, c], i) => { const b = h('button', { type: 'button', title: name, 'aria-label': name, style: `--c:${c}`, onclick: () => setSetting('accent', i) }); onSettings(() => b.classList.toggle('is-on', settings.accent === i)); return b; }))
      ],
      Desktop: () => [row('Desktop icons', toggle('icons')), row('Widgets', toggle('widgets'), 'Clock, system, now playing and currently'), row('Dock size', choice('dock', [['s', 'Small'], ['m', 'Medium'], ['l', 'Large']]))],
      Clock: () => [row('24-hour clock', toggle('clock24')), row('Show seconds', toggle('seconds'))],
      Display: () => [row('Brightness', slider('brightness')), row('Night light', toggle('night'), 'Warmer colours'), row('Animations', toggle('motion'), 'Window and menu transitions'), row('Full screen', h('button', { type: 'button', class: 'btn', onclick: toggleFullscreen }, 'Toggle'), 'Alt + U')],
      Sound: () => [row('Volume', vol()), row('Music', h('button', { type: 'button', class: 'btn', onclick: () => { player.analyser(); player.toggle(); } }, 'Play / pause'))],
      Notifications: () => [row('Do not disturb', toggle('dnd'), 'Hides notifications')],
      Network: () => [row('Wi-Fi', toggle('wifi'), 'KESH_NET')],
      Keyboard: () => [shortcutsApp()],
      About: () => [h('div', { class: 'set-about' }, h('b', {}, 'KESH_OS 26.10'), h('span', {}, 'A portfolio by Keshav Jindal. Built with plain HTML, CSS and JavaScript, plus Three.js for the planet.'),
        h('dl', { class: 'set-info' }, info().flatMap(([k, v]) => [h('dt', {}, k), h('dd', {}, String(v))])),
        h('div', { class: 'set-links' }, SOCIALS.map(([k, label, url]) => link(url, `${label} ↗`))))]
    };
    const nav = h('nav', { class: 'set-nav' });
    const show = name => { for (const b of nav.children) b.classList.toggle('is-on', b.textContent === name); pane.replaceChildren(h('h2', {}, name), ...pages[name]()); };
    for (const name of Object.keys(pages)) nav.append(h('button', { type: 'button', onclick: () => show(name) }, name));
    show('Appearance');
    return h('div', { class: 'app-settings' }, nav, pane);
  }
  function applyTheme(name) {
    const t = THEMES.find(x => x[0] === name);
    if (!t) return;
    settings.wallpaper = t[2];
    setSetting('accent', t[1]);
    notify('Theme', name);
  }
  function lock() { closeMenus(); lockScreen(stage, { avatar: PROFILE.avatar, timeStr, onUnlock: () => notify('Welcome back', 'kesh') }); }

  function pageApp(path, title) {
    return h('div', { class: 'app-page' },
      h('div', { class: 'app-resume-bar' }, h('span', {}, `kesh.dev${path}`), link(`${SITE}${path}`, 'OPEN IN BROWSER ↗', 'btn')),
      h('iframe', { src: `${SITE}${path}`, title, loading: 'lazy' }));
  }

  function resumeApp() {
    return h('div', { class: 'app-resume' },
      h('div', { class: 'app-resume-bar' }, h('span', {}, 'keshav-jindal-resume.pdf'), link(PROFILE.resume, 'DOWNLOAD ↓', 'btn btn-solid')),
      h('iframe', { src: `${PROFILE.resume}#view=FitH`, title: 'Resume', loading: 'lazy' }));
  }

  function contactApp() {
    const subject = h('input', { type: 'text', name: 'subject', placeholder: 'Subject', required: true });
    const bodyIn = h('textarea', { name: 'body', rows: 8, placeholder: 'Write a message...' });
    return h('form', { class: 'app-mail', onsubmit: e => { e.preventDefault(); location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject.value)}&body=${encodeURIComponent(bodyIn.value)}`; } },
      h('label', {}, h('span', {}, 'TO'), h('b', {}, PROFILE.email), h('button', { type: 'button', class: 'mail-copy', onclick: copyEmail }, 'COPY')),
      h('label', {}, h('span', {}, 'SUBJECT'), subject), bodyIn,
      h('div', { class: 'app-mail-foot' }, h('button', { type: 'submit', class: 'btn btn-solid' }, 'SEND WITH MY MAIL APP ↗')));
  }

  /* ---------- widgets ---------- */
  // macOS-style widgets on a two-column grid of 164px cells, 12 apart: clock and calendar (small),
  // system (medium), now playing and currently (small). Ink glass in Kesh's colours (the clock is the
  // one paper tile); the accent marks today, meters and the live state. Nothing scrolls: the bottom
  // row drops out on short screens instead (see desktop.css).
  const wHead = (label, app) => h('header', { class: 'w-head' }, h('span', { class: 'w-label' }, label), app && h('button', { type: 'button', class: 'w-open', onclick: () => openApp(app), 'aria-label': `Open ${APPS[app].title}` }, 'Open'));
  const glyph = d => h('span', { 'aria-hidden': 'true', html: `<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor">${d}</svg>` });
  const wCal = h('section', { class: 'widget w-clock', 'aria-label': 'Clock' }, h('span', { class: 'w-day' }), h('b', { class: 'w-time' }), h('span', { class: 'w-date' }));
  const wMonth = h('section', { class: 'widget w-month', 'aria-label': 'Calendar' }, h('div', { class: 'w-cal' }));
  const wNow = h('section', { class: 'widget w-now' }, wHead('Now playing', 'music'), h('b', { class: 'w-track' }), h('span', { class: 'w-artist' }),
    h('div', { class: 'w-ctrls' },
      h('button', { type: 'button', onclick: () => player.prev(), 'aria-label': 'Previous' }, glyph('<path d="M4 3h2v10H4zM13 3v10L6.5 8z"/>')),
      h('button', { type: 'button', class: 'w-play', onclick: () => { player.analyser(); player.toggle(); }, 'aria-label': 'Play' }, glyph('<path class="g-play" d="M5 3l9 5-9 5z"/><path class="g-pause" d="M4 3h3v10H4zM9 3h3v10H9z"/>')),
      h('button', { type: 'button', onclick: () => player.next(), 'aria-label': 'Next' }, glyph('<path d="M10 3h2v10h-2zM3 3v10l6.5-5z"/>'))),
    h('div', { class: 'w-bar' }, h('i')));
  const wStatus = h('section', { class: 'widget w-status' }, wHead('Currently'),
    h('ul', {}, h('li', {}, h('i', { class: 'w-dot' }), 'Research assistant @ CSULB'), h('li', {}, h('i', { class: 'w-dot' }), 'G.A.T.E.S. Gate 1 measured live'), h('li', {}, h('i', { class: 'w-dot is-open' }), 'LaunchGuard in development')));
  const wMon = monitorWidget(wHead('System', 'monitor'));
  widgets.append(wCal, wMonth, wMon.el, wNow, wStatus);

  const pad = n => String(n).padStart(2, '0');
  const timeStr = d => d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: settings.seconds ? '2-digit' : undefined, hour12: !settings.clock24 });
  function tick() {
    const now = new Date();
    const t = timeStr(now), mer = t.match(/\s?([AP]\.?M\.?)$/i);
    wCal.querySelector('.w-time').replaceChildren(mer ? t.slice(0, mer.index) : t, mer ? h('small', {}, mer[1]) : '');
    wCal.querySelector('.w-day').textContent = now.toLocaleDateString([], { weekday: 'long' });
    wCal.querySelector('.w-date').textContent = now.toLocaleDateString([], { month: 'long', day: 'numeric' });
    clockBtn.textContent = `${now.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}  ${t}`;
  }
  function calendar(el) {
    const now = new Date(), y = now.getFullYear(), m = now.getMonth();
    const first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
    el.replaceChildren(h('p', {}, now.toLocaleDateString([], { month: 'long' })),
      h('div', { class: 'cal-grid' }, ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => h('em', {}, d)), Array.from({ length: first }, () => h('span')),
        Array.from({ length: days }, (_, i) => h('span', { class: i + 1 === now.getDate() ? 'is-today' : null }, String(i + 1)))));
  }
  let ticker = 0;
  onSettings(() => { tick(); if (ticker) { clearInterval(ticker); ticker = setInterval(tick, settings.seconds ? 1000 : 15000); } });
  calendar(wMonth.querySelector('.w-cal'));
  const startTimers = () => { clearInterval(ticker); tick(); ticker = setInterval(tick, settings.seconds ? 1000 : 15000); if (settings.widgets) wMon.start(); };
  const stopTimers = () => { clearInterval(ticker); wMon.stop(); };
  onSettings(() => { if (settings.widgets && !stage.hidden) wMon.start(); else wMon.stop(); });
  startTimers();

  const syncPlayer = () => {
    wNow.querySelector('.w-track').textContent = player.track.title;
    wNow.querySelector('.w-artist').textContent = player.track.artist;
    const play = wNow.querySelector('.w-play');
    play.classList.toggle('is-playing', player.playing);
    play.setAttribute('aria-label', player.playing ? 'Pause' : 'Play');
    const a = player.audio;
    wNow.querySelector('.w-bar i').style.width = a.duration ? `${a.currentTime / a.duration * 100}%` : '0';
    nowEl.textContent = player.playing ? `♪ ${player.track.title}` : '';
    statusBtn.classList.toggle('is-muted', player.audio.muted || player.audio.volume === 0);
  };
  player.addEventListener('change', syncPlayer);
  syncPlayer();

  // Battery, only when the browser exposes it.
  const batt = statusBtn.querySelector('.st-batt'), pct = statusBtn.querySelector('.st-pct');
  if (navigator.getBattery) navigator.getBattery().then(b => {
    const s = () => { batt.firstChild.style.width = `${Math.round(b.level * 100)}%`; pct.textContent = `${Math.round(b.level * 100)}%`; batt.classList.toggle('is-charging', b.charging); };
    s(); b.addEventListener('levelchange', s); b.addEventListener('chargingchange', s);
  }).catch(() => { batt.remove(); pct.remove(); }); else { batt.remove(); pct.remove(); }

  /* ---------- menus: app grid, calendar, control panel, context menu ---------- */
  function closeMenus() { appGrid.hidden = true; flyout.hidden = true; ctxMenu.hidden = true; launcherBtn.classList.remove('is-on'); }
  // The app menu: a compact panel with search, the apps, and power options. It opens next to
  // whichever button summoned it (top-left logo or the dock's grid button).
  const COMMANDS = [
    ...THEMES.map(([name]) => [`Theme: ${name}`, 'gear', () => applyTheme(name)]),
    ['Lock screen', 'lock', () => lock()], ['Restart', 'gear', () => reboot()], ['Shut down (back to the website)', 'exe', () => shutdown()],
    ['Toggle widgets', 'gear', () => setSetting('widgets', !settings.widgets)], ['Toggle night light', 'gear', () => setSetting('night', !settings.night)],
    ['Do not disturb', 'gear', () => setSetting('dnd', !settings.dnd)]
  ];
  function toggleGrid(from = 'dock') {
    const open = appGrid.hidden || appGrid.dataset.from !== from;
    closeMenus();
    if (!open) return;
    const q = h('input', { type: 'search', placeholder: 'Search apps and projects', 'aria-label': 'Search apps', autocomplete: 'off' });
    const grid = h('div', { class: 'start-grid' });
    const entries = Object.entries(APPS).filter(([k]) => k !== 'viewer');
    const render = () => {
      const t = q.value.trim().toLowerCase();
      // Apps first; projects only appear once you search, so the menu stays short.
      const apps = entries.filter(([k, a]) => t ? a.title.toLowerCase().includes(t) : !k.startsWith('case:')).map(([k, a]) => h('button', { type: 'button', role: 'menuitem', onclick: () => openApp(k) }, icon(a.icon, 'start-ic'), h('span', {}, a.title)));
      const cmds = t ? COMMANDS.filter(([label]) => label.toLowerCase().includes(t)).map(([label, ic, fn]) => h('button', { type: 'button', role: 'menuitem', onclick: () => { closeMenus(); fn(); } }, icon(ic, 'start-ic'), h('span', {}, label))) : [];
      grid.replaceChildren(...apps, ...cmds);
    };
    q.addEventListener('input', render);
    q.addEventListener('keydown', e => { if (e.key === 'Enter') grid.querySelector('button')?.click(); if (e.key === 'Escape') closeMenus(); });
    render();
    appGrid.replaceChildren(
      h('div', { class: 'start-head' }, h('img', { src: PROFILE.avatar, alt: '' }), h('div', {}, h('b', {}, 'kesh'), h('span', {}, 'Keshav Jindal'))),
      q, grid,
      h('div', { class: 'start-foot' },
        h('button', { type: 'button', onclick: () => openApp('settings') }, 'Settings'),
        h('button', { type: 'button', onclick: lock }, 'Lock'),
        h('button', { type: 'button', onclick: () => { closeMenus(); reboot(); } }, 'Restart'),
        h('button', { type: 'button', onclick: shutdown }, 'Shut down')));
    appGrid.dataset.from = from;
    appGrid.hidden = false;
    q.focus();
  }
  function openFlyout(kind, build) {
    const was = !flyout.hidden && flyout.dataset.kind === kind;
    closeMenus();
    if (was) return;
    flyout.dataset.kind = kind;
    flyout.replaceChildren(...build());
    flyout.hidden = false;
  }
  clockBtn.addEventListener('click', e => { e.stopPropagation(); openFlyout('cal', () => { const cal = h('div', { class: 'w-cal' }); calendar(cal); return [h('b', { class: 'fly-time' }, timeStr(new Date())), cal]; }); });
  statusBtn.addEventListener('click', e => {
    e.stopPropagation();
    openFlyout('panel', () => {
      const tile = (key, label, sub) => { const b = h('button', { type: 'button', class: 'cp-tile', onclick: () => setSetting(key, !settings[key]) }, h('b', {}, label), h('span', {}, sub)); onSettings(() => b.classList.toggle('is-on', !!settings[key])); return b; };
      const vol = h('input', { type: 'range', min: 0, max: 100, value: Math.round(player.audio.volume * 100), 'aria-label': 'Volume' });
      vol.addEventListener('input', () => { player.audio.volume = vol.value / 100; player.audio.muted = false; syncPlayer(); });
      const bright = h('input', { type: 'range', min: 30, max: 100, value: settings.brightness, 'aria-label': 'Brightness' });
      bright.addEventListener('input', () => setSetting('brightness', Number(bright.value)));
      return [
        h('label', { class: 'cp-slider' }, h('i', { class: 'st-vol' }), vol),
        h('label', { class: 'cp-slider' }, h('i', { class: 'st-sun' }), bright),
        h('div', { class: 'cp-tiles' }, tile('wifi', 'Wi-Fi', 'KESH_NET'), tile('night', 'Night light', 'Warm'), tile('widgets', 'Widgets', 'Desktop'), tile('dnd', 'Do not disturb', 'Quiet')),
        h('div', { class: 'cp-foot' },
          h('button', { type: 'button', onclick: () => { player.analyser(); player.toggle(); closeMenus(); } }, player.playing ? 'Pause music' : 'Play music'),
          h('button', { type: 'button', onclick: () => openApp('settings') }, 'Settings'),
          h('button', { type: 'button', onclick: lock }, 'Lock'),
          h('button', { type: 'button', onclick: () => { closeMenus(); reboot(); } }, 'Restart'),
          h('button', { type: 'button', onclick: shutdown }, 'Shut down'))
      ];
    });
  });
  // The system menu, in the macOS place: about, settings, the launcher, then lock, restart, shut down.
  launcherBtn.addEventListener('click', e => {
    e.stopPropagation();
    const was = !ctxMenu.hidden && ctxMenu.dataset.kind === 'system';
    closeMenus();
    if (was) return;
    const item = (label, fn, keys) => h('button', { type: 'button', role: 'menuitem', onclick: () => { closeMenus(); fn(); } }, h('span', {}, label), keys ? h('kbd', {}, keys) : '');
    const about = () => { const w = openApp('settings'); [...w.el.querySelectorAll('.set-nav button')].find(b => b.textContent === 'About')?.click(); };
    ctxMenu.replaceChildren(item('About KeshOS', about), h('hr'), item('System Settings...', () => openApp('settings')), item('Launcher', () => toggleGrid('top'), 'Alt Space'), item('Keyboard Shortcuts', () => openApp('shortcuts'), 'Alt /'), h('hr'),
      item('Lock Screen', lock, 'Alt L'), item('Restart...', reboot), item('Shut Down...', shutdown));
    ctxMenu.dataset.kind = 'system';
    const s = stage.getBoundingClientRect(), r = launcherBtn.getBoundingClientRect();
    Object.assign(ctxMenu.style, { left: `${r.left - s.left}px`, top: `${r.bottom - s.top + 4}px` });
    ctxMenu.hidden = false;
    launcherBtn.classList.add('is-on');
  });
  gridBtn.addEventListener('click', e => { e.stopPropagation(); toggleGrid('dock'); });
  for (const el of [appGrid, flyout, ctxMenu]) el.addEventListener('click', e => e.stopPropagation());
  stage.addEventListener('click', () => closeMenus());
  stage.addEventListener('contextmenu', e => {
    if (e.target.closest('.os-window,.os-dock,.os-topbar,.os-widgets')) return;
    e.preventDefault();
    closeMenus();
    const s = stage.getBoundingClientRect();
    const item = (label, fn) => h('button', { type: 'button', onclick: () => { closeMenus(); fn(); } }, label);
    ctxMenu.dataset.kind = 'desktop';
    ctxMenu.replaceChildren(item('Open Terminal here', () => openApp('terminal')), item('Open Files', () => openApp('files')),
      item('Next wallpaper', () => setSetting('wallpaper', (settings.wallpaper + 1) % WALLPAPERS.length)),
      item(settings.widgets ? 'Hide widgets' : 'Show widgets', () => setSetting('widgets', !settings.widgets)), item('Settings', () => openApp('settings')));
    Object.assign(ctxMenu.style, { left: `${Math.min(e.clientX - s.left, s.width - 210)}px`, top: `${Math.min(e.clientY - s.top, s.height - 210)}px` });
    ctxMenu.hidden = false;
  });

  /* ---------- desktop icons ---------- */
  iconsEl.addEventListener('click', e => {
    const ic = e.target.closest('.os-icon');
    if (!ic) return;
    for (const i of iconsEl.children) i.classList.toggle('is-sel', i === ic);
    if (ic.dataset.app && (mobile() || e.detail === 0)) openApp(ic.dataset.app);
  });
  iconsEl.addEventListener('dblclick', e => { const ic = e.target.closest('.os-icon[data-app]'); if (ic) openApp(ic.dataset.app); });

  /* ---------- keyboard ---------- */
  const gameKey = down => e => { if (stage.hidden || !focusedKey) return; wins.get(focusedKey)?.content.console?.key(e, down); };
  addEventListener('keydown', gameKey(true));
  addEventListener('keyup', gameKey(false));
  addEventListener('keydown', e => {
    if (stage.hidden) return;
    if (e.key === 'Escape') return closeMenus();
    if (!e.altKey || e.ctrlKey || e.metaKey) return;
    const k = e.key.toLowerCase(), f = focusedKey;
    const act = { ' ': () => toggleGrid('center'), enter: () => openApp('terminal'), e: () => openApp('files'), w: () => f && closeApp(f), m: () => f && minimize(f),
      f: () => f && toggleMax(f), l: lock, u: toggleFullscreen, t: () => applyTheme(THEMES[(THEMES.findIndex(t => t[1] === settings.accent && t[2] === settings.wallpaper) + 1) % THEMES.length][0]), '/': () => openApp('shortcuts') }[k];
    if (act) { e.preventDefault(); act(); }
  });
  addEventListener('kesh:play', e => {
    if (stage.hidden) return;
    closeApp('arcade');
    setTimeout(() => openApp('arcade', { build: () => arcadeApp(e.detail) }), e.detail ? 180 : 0);
  });
  const notify = notifier(stage, () => settings.dnd);
  void SHORTCUTS;

  registerCommands(Object.entries(APPS).filter(([k]) => k !== 'viewer').map(([k, a]) => ({ group: 'KESH_OS', label: `Open ${a.title}`, when: () => !stage.hidden, run: () => openApp(k) })));

  /* ---------- boot ---------- */
  function reboot() { for (const k of [...wins.keys()]) closeApp(k); runBoot(); }
  function runBoot() {
    boot.hidden = false;
    boot.classList.remove('is-done');
    const lines = ['KESH_OS 26.10 tty1', '', 'kesh login: kesh', `Last login: ${new Date().toDateString()} on tty1`, '', `[ OK ] mounted ~/projects        ${Object.keys(PROJECTS).length} folders`, '[ OK ] mounted ~/elsewhere       interests, path', `[ OK ] started KESH_BOY          ${CARTRIDGES.length} cartridges`, `[ OK ] started music daemon      ${PLAYLIST.length} tracks`, '[ OK ] reached target graphical session'];
    const done = () => {
      if (boot.classList.contains('is-done')) return;
      boot.classList.add('is-done');
      setTimeout(() => { boot.hidden = true; }, 400);
      if (!wins.size) openApp('about');
      setTimeout(() => notify('Welcome back, kesh', 'Alt + Space opens the launcher. Alt + / lists every shortcut.'), 500);
    };
    bootSplash(boot, lines, done);
    boot.onclick = done;
  }
  runBoot();

  // Leaving the desktop hands control back to the host page (the review shell, or the site).
  function logout() { closeMenus(); dispatchEvent(new CustomEvent('kesh:os-exit')); }
  // Shut down: close every window, collapse the screen like a CRT switching off (the reverse of the
  // site's K. switch), then go back to the website. The desktop is restored for the next visit.
  let shuttingDown = false;
  function shutdown() {
    if (shuttingDown) return;
    closeMenus();
    for (const k of [...wins.keys()]) closeApp(k);
    if (reduceMotion) { logout(); return; }
    shuttingDown = true;
    const anim = stage.animate([
      { transform: 'none', filter: 'none' },
      { transform: 'scale(1, .004)', filter: 'brightness(3)', offset: .55 },
      { transform: 'scale(.004, .004)', filter: 'brightness(6)' }
    ], { duration: 700, easing: 'cubic-bezier(.6,0,.4,1)', fill: 'forwards' });
    anim.finished.then(() => {
      logout();
      setTimeout(() => { anim.cancel(); shuttingDown = false; }, 900);
    });
  }
  // Arriving from the site's K. button replays the boot, so the switch reads as one transformation.
  addEventListener('kesh:os-boot', () => { if (!boot.hidden) return; runBoot(); });
  addEventListener('review:view', e => {
    if (e.detail === 'desktop') { startTimers(); cursorAccent(ACCENTS[settings.accent % ACCENTS.length][1]); }
    else { stopTimers(); cursorAccent(null); }
  });
  cursorAccent(ACCENTS[settings.accent % ACCENTS.length][1]);
}
