import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "KESH_OS is this portfolio rebuilt as a desktop that boots in the browser, with windows you can drag, resize and snap. A portfolio is usually a page you scroll, and I wanted one you could use.",
    "It is plain HTML, CSS and JavaScript: ES modules served as static files, no framework, no bundler and no build step. The JavaScript and CSS come to 195,608 bytes.",
    "The K. mark in the corner is the power switch: it collapses the page like a CRT, then the desktop boots.",
    "diagram",
    "Alt + Space opens the launcher and Alt + Enter opens the terminal, which takes help, ls, open, whoami, play and next. It is live at /os.",
    { src: "/story/kesh-os-launcher.webp", alt: "The KESH_OS launcher open over the desktop: an app grid, a search box and power buttons", caption: "The launcher.", width: 1280, height: 800 },
    "The desktop is also a template, so you can fork it. The page emits webos:boot, webos:view, webos:play and webos:exit events for anything that embeds it. You only need to touch three files, config.js, data.js and index.html.",
];

export default entry;
