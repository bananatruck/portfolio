import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "KESH_OS is this portfolio rebuilt as a desktop that boots in the browser, with windows you can drag, resize and snap. A portfolio is usually a page you scroll, and I wanted one you could use.",
    "It is plain HTML, CSS and JavaScript: ES modules served as static files, no framework, no bundler and no build step. The site copy puts it at around 190 KB of hand-written JavaScript and CSS.",
    "diagram",
    "The desktop is also a template, so you can fork it. You only need to touch three files, config.js, data.js and index.html, and the page emits webos:boot, webos:view, webos:play and webos:exit events for anything that embeds it.",
    "Alt + Space opens the launcher and Alt + Enter opens the terminal, which takes help, ls, open, whoami, play and next. It is live at /os.",
];

export default entry;
