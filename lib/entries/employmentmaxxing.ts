import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "Employmentmaxxing is a self-hosted job tracker for US AI/ML, software and quantum internships, co-ops and entry-level roles. It is built for CS students.",
    "It scrapes more than 100 company career pages on Greenhouse and Lever and a list of 130 AI and tech startups, then a link verifier checks the apply links and a deduplicator merges repeats. A 7-factor scorer rates each role against your resume using more than 200 skill mappings, and applications move through 6 stages on a Kanban board.",
    "The backend is FastAPI with APScheduler running the scrapes in the background, and the frontend is plain HTML, CSS and JavaScript."
];

export default entry;
