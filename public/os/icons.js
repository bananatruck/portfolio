// KESH_OS icons. Every icon is the same macOS-style folder: a back panel with its tab in the icon's
// strong colour, a front panel in a pale tint of it lit from the top, two faint page edges near the
// bottom, and one flat glyph pressed into the front in the strong colour. Folder and glyphs are drawn
// here, nothing copied.
//
// Each entry: [back, front top, front bottom, glyph colour, glyph]. A glyph is drawn on a 24-unit box
// as a function of (c, f): c is the glyph colour, f the front colour for cut-outs.
const fill = c => `fill="${c}"`;
const line = (c, w = 2.6) => `stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"`;

const GLYPHS = {
  // PROJECT.EXE: the K monogram with its cursor square.
  exe: c => `<path d="M5.5 2.5v19M18.5 2.5L7 13.5M11 10l6.2 11.5" ${line(c, 3.4)}/><rect x="19.6" y="17.6" width="3.9" height="3.9" ${fill(c)}/>`,
  term: c => `<path d="M3.5 5l7 7-7 7M13 19.5h8" ${line(c, 3)}/>`,
  folder: () => '',
  // Elsewhere: books on a shelf.
  ink: c => `<rect x="3" y="4" width="4.6" height="15" rx="1.2" ${fill(c)}/><rect x="9.3" y="1.5" width="4.6" height="17.5" rx="1.2" ${fill(c)}/><rect x="16" y="4" width="4.6" height="15" rx="1.2" ${fill(c)} transform="rotate(-15 18.3 19)"/><path d="M1.5 21.6h21" ${line(c, 2.4)}/>`,
  game: (c, f) => `<path d="M7.5 6h9a6.5 6.5 0 016.3 8l-.9 3.6a3 3 0 01-5 1.4L14.6 16.8H9.4L7.1 19a3 3 0 01-5-1.4L1.2 14a6.5 6.5 0 016.3-8z" ${fill(c)}/><path d="M7 9.5v5M4.5 12h5" ${line(f, 1.8)}/><circle cx="16.5" cy="10.6" r="1.3" ${fill(f)}/><circle cx="19" cy="13.4" r="1.3" ${fill(f)}/>`,
  music: c => `<path d="M8.6 18V5.2L20.8 3v12.8" ${line(c, 2.5)}/><path d="M8.6 9.4L20.8 7.2" ${line(c, 2.5)}/><ellipse cx="5.8" cy="18.3" rx="3.6" ry="2.9" ${fill(c)}/><ellipse cx="18" cy="16.1" rx="3.6" ry="2.9" ${fill(c)}/>`,
  mail: c => `<rect x="2" y="4.5" width="20" height="15" rx="2.6" ${line(c, 2.4)}/><path d="M3.5 6.5L12 13l8.5-6.5" ${line(c, 2.4)}/>`,
  pdf: c => `<path d="M6 1.5h8.5l5.5 5.5v14a1.5 1.5 0 01-1.5 1.5H6a1.5 1.5 0 01-1.5-1.5V3A1.5 1.5 0 016 1.5z" ${line(c, 2.3)}/><path d="M14.3 1.8V7.2h5.4M8.5 12h7M8.5 16h7" ${line(c, 2.3)}/>`,
  // Case files: a clipboard.
  case: c => `<rect x="4" y="3.5" width="16" height="19" rx="2.4" ${line(c, 2.4)}/><rect x="8" y="1" width="8" height="4.8" rx="1.6" ${fill(c)}/><path d="M8 11h8M8 15h8M8 19h5" ${line(c, 2.2)}/>`,
  // Settings: three sliders.
  gear: c => `<path d="M2.5 5h19M2.5 12h19M2.5 19h19" stroke="${c}" stroke-opacity=".5" stroke-width="2.2" stroke-linecap="round"/><circle cx="16" cy="5" r="3.2" ${fill(c)}/><circle cx="7" cy="12" r="3.2" ${fill(c)}/><circle cx="13" cy="19" r="3.2" ${fill(c)}/>`,
  image: c => `<rect x="1.5" y="3" width="21" height="18" rx="2.8" ${line(c, 2.3)}/><circle cx="16.3" cy="8.5" r="2.2" ${fill(c)}/><path d="M3 19.5l6.2-7.4 4.4 5 2.8-3 5.1 5.4z" ${fill(c)}/>`,
  research: c => `<circle cx="10" cy="10" r="6.8" ${line(c, 3)}/><path d="M15.2 15.2l6 6" ${line(c, 3.6)}/>`,
  blog: c => `<path d="M2.5 4h14M2.5 9.5h14M2.5 15h7" ${line(c, 2.6)}/><path d="M12 22.5l9-9 2.8 2.8-9 9H12z" ${fill(c)} transform="translate(-1.5 -2)"/>`,
  // The app launcher keeps its coloured squares, one per folder colour.
  grid: () => ['#ff7f72', '#f6cd7a', '#bfe86a', '#45d6c4', '#6cbcff', '#a88cff', '#ff7aaa', '#fbfaf5', '#8ff0b8']
    .map((k, i) => `<rect x="${1.5 + (i % 3) * 7.5}" y="${1.5 + Math.floor(i / 3) * 7.5}" width="6" height="6" rx="1.6" fill="${k}"/>`).join(''),
  github: c => `<path transform="translate(-4.8 -4.8) scale(2.1)" ${fill(c)} d="M8 3a5 5 0 00-1.6 9.7c.3 0 .4-.1.4-.3v-1c-1.4.3-1.7-.6-1.7-.6-.2-.6-.6-.8-.6-.8-.5-.3 0-.3 0-.3.5 0 .8.5.8.5.4.8 1.2.6 1.5.4 0-.3.2-.6.3-.7-1.1-.1-2.3-.6-2.3-2.5 0-.6.2-1 .5-1.4 0-.1-.2-.7.1-1.4 0 0 .4-.1 1.4.5a4.8 4.8 0 012.6 0c1-.6 1.4-.5 1.4-.5.3.7.1 1.3.1 1.4.3.4.5.8.5 1.4 0 1.9-1.2 2.4-2.3 2.5.2.2.3.5.3 1v1.5c0 .2.1.3.4.3A5 5 0 008 3z"/>`,
  linkedin: c => `<path transform="translate(-4.8 -4.2) scale(2)" ${fill(c)} d="M4 7h2v5H4zM5 4.2a1.1 1.1 0 110 2.2 1.1 1.1 0 010-2.2zM7.5 7h1.9v.7c.3-.5.9-.9 1.8-.9 1.5 0 1.8 1 1.8 2.2V12h-2V9.4c0-.6 0-1.3-.8-1.3s-.9.6-.9 1.3V12h-1.8z"/>`,
  scribble: c => `<path d="M2.5 21.5c3.5-7.5 7.2-12.3 10.8-9.8s-2.4 7.2 1.2 8.4S20.5 13 21.6 2.5" ${line(c, 2.8)}/>`,
  calc: c => `<path d="M6 2.5v7M2.5 6h7M14.5 6h7M3.5 14.5l5 5M8.5 14.5l-5 5M14.5 15h7M14.5 19.5h7" ${line(c, 2.6)}/>`,
  monitor: c => `<path d="M1.5 6h21M1.5 12h21" stroke="${c}" stroke-opacity=".28" stroke-width="1.2"/><path d="M1.5 16.5l5-4 4.5 3.2 5.5-8.7 4.2 5 2.3-1.8" ${line(c, 2.6)}/><path d="M1.5 21.5h21" stroke="${c}" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>`,
  camera: (c, f) => `<path d="M8 6l1.8-3h4.4L16 6z" ${fill(c)}/><rect x="1.5" y="5.5" width="21" height="15.5" rx="3.4" ${fill(c)}/><circle cx="12" cy="13.2" r="4.8" ${fill(f)}/><circle cx="12" cy="13.2" r="2.4" ${fill(c)}/><circle cx="19" cy="8.8" r="1.1" ${fill(f)}/>`,
  keys: c => `<rect x="1.2" y="5" width="21.6" height="14" rx="2.6" ${line(c, 2.2)}/><g ${fill(c)}>${[5, 8.5, 12, 15.5, 19].map(x => `<circle cx="${x}" cy="9.2" r="1.1"/>`).join('')}${[6.7, 10.2, 13.7, 17.2].map(x => `<circle cx="${x}" cy="12.4" r="1.1"/>`).join('')}</g><path d="M7.5 15.7h9" ${line(c, 2)}/>`,
  lock: (c, f) => `<path d="M7 11V7.5a5 5 0 0110 0V11" ${line(c, 2.8)}/><rect x="3.5" y="10" width="17" height="12.5" rx="2.8" ${fill(c)}/><circle cx="12" cy="15.4" r="1.8" ${fill(f)}/><path d="M12 16v3" ${line(f, 1.6)}/>`
};

// [back, front top, front bottom, glyph colour]
const THEME = {
  folder: ['#3c9be0', '#8bd3fb', '#5fb7ee', '#2c7fc4'],
  exe: ['#1b1b1d', '#4a4a50', '#2a2a2e', '#ecebe5'],
  term: ['#1f8f58', '#2f3d35', '#18211c', '#8ff0b8'],
  ink: ['#d6336c', '#ffc6d9', '#f89cbc', '#c42a60'],
  game: ['#5b3fd6', '#ddd2ff', '#b9a8fb', '#5238c8'],
  music: ['#d93a40', '#ffcdc8', '#ffa69e', '#cf3439'],
  mail: ['#12867a', '#acf0e6', '#7fdccf', '#0e786d'],
  pdf: ['#a9a395', '#fdfcf8', '#e6e2d8', '#3a3a38'],
  case: ['#d99a2b', '#fee6b4', '#f6cd7a', '#ae7412'],
  gear: ['#59606a', '#d9dde2', '#b5bbc3', '#4f5660'],
  image: ['#2f8fd8', '#c4ebff', '#93d4fb', '#2879bd'],
  research: ['#3940c9', '#ccd0ff', '#a6acff', '#343abd'],
  blog: ['#5f9e22', '#e1f6b8', '#c2e886', '#4c8616'],
  grid: ['#26272b', '#5b5d63', '#36373c', '#fff'],
  github: ['#16191d', '#3d434c', '#23272c', '#ffffff'],
  linkedin: ['#0a5cad', '#b0d6fb', '#7db8f2', '#0a5aa8'],
  scribble: ['#e0b52a', '#fff5c4', '#ffe27a', '#7d5f05'],
  calc: ['#ec6b12', '#ffdab6', '#ffb877', '#d0590a'],
  monitor: ['#0c1a2c', '#2a4a70', '#13263d', '#6ff5c0'],
  camera: ['#8a2fb0', '#f1cbfb', '#dca2f0', '#7f28a4'],
  keys: ['#8f8f9a', '#f6f6f9', '#dcdce3', '#3a3a40'],
  lock: ['#1e2227', '#5b626c', '#383e46', '#ecedf0']
};

// The front panel's shape, shared by its clip and its fill.
const FACE = 'x="5" y="18.5" width="54" height="34.5" rx="5.5"';
const mix = (a, b) => '#' + [1, 3, 5].map(i => Math.round((parseInt(a.slice(i, i + 2), 16) + parseInt(b.slice(i, i + 2), 16)) / 2).toString(16).padStart(2, '0')).join('');

// Gradients, the face clip and the pressed-in look of the glyph live once in a rendered (zero-size)
// defs block.
export const ICON_DEFS = `<svg class="os-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>${Object.entries(THEME).map(([k, [, top, bottom]]) =>
  `<linearGradient id="kf-${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient>`).join('')
}<linearGradient id="kb-sheen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient><clipPath id="kf-face"><rect ${FACE}/></clipPath><filter id="k-press" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy=".7" stdDeviation=".25" flood-color="#fff" flood-opacity=".35"/></filter></defs></svg>`;

const folder = k => {
  const [back, top, bottom, ink] = THEME[k];
  const glyph = GLYPHS[k](ink, mix(top, bottom));
  return `<svg viewBox="0 0 64 64">`
    // Back panel and tab.
    + `<path d="M9 11h12.6a4 4 0 012.8 1.2l2.2 2.2a4 4 0 002.8 1.2H55a4 4 0 014 4V46H5V15a4 4 0 014-4z" fill="${back}"/>`
    + `<path d="M9 11h12.6a4 4 0 012.8 1.2l2.2 2.2a4 4 0 002.8 1.2H55a4 4 0 014 4V46H5V15a4 4 0 014-4z" fill="url(#kb-sheen)"/>`
    // The front casts a thin shadow on the back, then the front itself.
    + `<rect x="5" y="17.6" width="54" height="34.5" rx="5.5" fill="#000" fill-opacity=".18"/>`
    + `<rect ${FACE} fill="url(#kf-${k})"/>`
    + `<g clip-path="url(#kf-face)"><path d="M5 19.1h54" stroke="#fff" stroke-opacity=".55" stroke-width=".9"/>`
    + `<path d="M5 47.8h54" stroke="#fff" stroke-opacity=".38" stroke-width=".8"/><path d="M5 49.8h54" stroke="${back}" stroke-opacity=".2" stroke-width=".8"/><path d="M5 51.4h54" stroke="#fff" stroke-opacity=".25" stroke-width=".7"/></g>`
    + (glyph ? `<g transform="translate(21 23.5) scale(.92)" filter="url(#k-press)">${glyph}</g>` : '')
    + `</svg>`;
};

export const ICON = Object.fromEntries(Object.keys(THEME).map(k => [k, folder(k)]));
