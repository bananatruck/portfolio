import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "CSULB Tracker is a static site for Computer Science B.S. students at CSULB. It checks degree requirements, shows what blocks each course and helps plan the last semesters.",
    "It follows the 2026-27 catalog, counts toward 120 units and is an unofficial helper: the catalog and your ARR always win. There is no build step, and the tests use Node's built-in runner.",
    "Picking a track adds its lane to the flow.",
    { src: "/story/csulb-tracker-software-track.webp", alt: "The same flowchart after choosing the Software track, with a Software Development lane added", caption: "The Software track added.", width: 1280, height: 800 },
    "It went live on 2026-11-05, with tests passing locally and in CI."
];

export default entry;
