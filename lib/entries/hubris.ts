import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "Hubris is a local-first tracker for activities, habits and goals. It is for comparing what I meant to do this week with what I actually did.",
    "It runs as a Chrome extension built with React, Vite and TypeScript, stored in IndexedDB. It loads unpacked in Chrome 116 or newer, makes no network requests, has no analytics, and asks only for the sidePanel and alarms permissions.",
    "An activity scores its times done divided by its weekly goal, capped at 100. Categories weigh High 40%, Medium 35% and Low 25%, so a High activity at 60 and a Medium at 50 give (0.40 x 60 + 0.35 x 50) / 0.75 = 55.3. The overall score is 36% Career, 36% Health and 28% Hobbies, and the scoring lives in its own core package, separate from the extension.",
    "A score of 80 or more is On track, 50 to 79 is Catching up and below 50 is Needs love. The side panel runs the same app beside the page, and the toolbar badge shows this week's score.",
    { src: "/story/hubris-trends.webp", alt: "The Hubris Trends view: Career 55, Health 88 and Hobbies 61, a stacked weekly score trend ending at 69 for the week of Nov 16 to 22, and the start of a 12-week consistency grid", caption: "The Trends view, with demo data.", width: 380, height: 600 },
    "The Chrome extension is working and tested. The mobile app is an Expo prototype."
];

export default entry;
