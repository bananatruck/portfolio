import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "Employmentmaxxing is a self-hosted job tracker for US AI/ML, software and quantum internships, co-ops and entry-level roles. It is built for CS students.",
    "Scrapers pull listings from company career pages on Greenhouse and Lever and from startup sources, then a link verifier checks the apply links and a deduplicator merges repeats. A 7-factor scorer rates each role against your resume, and applications move through 6 stages on a Kanban board.",
    "The backend is FastAPI with APScheduler running the scrapes in the background. The frontend is plain HTML, CSS and JavaScript with Chart.js.",
];

export default entry;
