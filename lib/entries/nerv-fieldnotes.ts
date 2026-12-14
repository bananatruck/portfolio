import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "NERV Fieldnotes is a native sticky notes app for Arch Linux, written in Rust with GTK4 and SQLite. Launching it opens the most recently edited sticky in a small desktop window, and the three dots in its corner open the whole notes board.",
    { src: "/story/nerv-fieldnotes-sticky.webp", alt: "A single NERV Fieldnotes sticky note window", caption: "One sticky, opened from the app menu.", width: 370, height: 340 },
    "Each sticky is its own resizable window and saves as you type. The board has search, pinned notes, archive, trash and an agent inbox.",
    "Forward to agent turns a note into a handoff that can be copied, saved as Markdown or sent to the local inbox, which agents read through a command line tool that returns JSON. The app never runs note text or starts an agent by itself.",
    "It replaced an earlier browser version of the app, and backups from that version import directly. Notes stay on the device and do not sync."
];

export default entry;
