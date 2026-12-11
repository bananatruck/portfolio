import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "clanker.tracker is a local-first Chrome extension for applying to a lot of jobs. It parses your resume, scans it against the posting, fills the application, writes a cover letter grounded in evidence and logs what was sent. It is wrapped in Clankerdom Deliverance, an idle RPG about being the villain.",
    "Parsing a PDF happens on your machine and the file never leaves it. The scan maps each requirement to evidence or to a named gap, and the extension has seven tabs in a Chrome side panel.",
    "Filling works down a ladder of tiers: site adapter, answer memory, label match, fuzzy match, and last the model. The review overlay shows which tier answered each field before anything is filled.",
    { src: "/story/clanker-review-overlay.webp", alt: "The review overlay listing fourteen form fields, each labelled with the tier that answered it, two left unanswered and a Fill 14 fields button", caption: "The review overlay, with sample data.", width: 840, height: 2506 },
    "The game runs on real actions only. Sending an application earns 2 DP, landing an interview earns 100, and if you did not apply you did not earn. Levels one to ten cost 100 DP in total, level 60 opens the Citadel and there are twelve achievements.",
    { src: "/story/clanker-applications-table.webp", alt: "The Applications table with fourteen rows, status, salary and next action columns, a rollup footer and a rank panel", caption: "The Applications table, with sample data.", width: 1440, height: 940 },
    "Two password boxes means signup, one means login, and a confirmation wall waits for me. It is open source, in alpha at milestone M8, with 553 passing tests."
];

export default entry;
