import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "Open Door is for people who look for free food, a clinic or a shower on a phone, often in a language other than English and often without ID, and for the organizations that help them, which keep their hours on paper and have no budget for a website.",
    "A volunteer fills in one form with services, hours, languages, whether ID is needed and who can come, and downloads a ZIP that is a complete agentic website. Every problem in the form is listed with a link to its field before the download is allowed.",
    "The help desk links many of those sites. Its agent has two website actions: one runs plain code over each organization's published services.json and puts the matching services on the page as cards, the other highlights one card. Hours reach the page through deterministic code, not a model, so the cards stay right even when a chat reply is not.",
    { src: "/story/open-door-results.webp", alt: "The help desk after the scripted demo model ran: two Saturday food services that need no ID and serve Spanish", caption: "Groceries on Saturday, without ID, in Spanish.", width: 1280, height: 800 },
    "A switch shows the same page as a person sees it and as an agent can act on it, and the help desk is in English and Spanish. I built it for the Open Agentic Web Challenge as a second, separate entry.",
    "107 unit and integration tests and 151 browser checks pass, with axe on every page. The three sample organizations are fictional, and no real organization uses it yet."
];

export default entry;
