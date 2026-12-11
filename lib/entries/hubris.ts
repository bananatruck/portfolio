import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "Hubris is a local-first tracker for activities, habits and goals. It is for comparing what I meant to do this week with what I actually did.",
    "It runs as a Chrome extension built with React, Vite and TypeScript, stored in IndexedDB. The extension makes no network requests, has no analytics, and asks only for the sidePanel and alarms permissions.",
    "An activity scores its times done divided by its weekly goal, capped at 100. Categories weigh High 40%, Medium 35% and Low 25%, and the overall score is 36% Career, 36% Health and 28% Hobbies. The scoring lives in its own core package, separate from the extension.",
    { src: "/story/hubris-sidepanel.webp", alt: "The Hubris side panel with a score ring at 69 marked Catching up, three category scores, a weekly score trend and a 12-week heatmap", caption: "The side panel, with demo data.", width: 1280, height: 800 },
    "The side panel runs the same app beside the page, and the toolbar badge shows this week's score. The Chrome extension is working and tested. The mobile app is an Expo prototype.",
];

export default entry;
