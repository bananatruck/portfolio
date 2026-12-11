import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "Bin It Right answers which bin an item goes in for Long Beach residents. It gives the City's own published rule word for word, with a link and the date the page was saved.",
    "The City's rules are spread across bilingual PDF flyers and more than a dozen web pages, and generic recycling tools can contradict them. Long Beach sends products labeled compostable to the trash, not the green cart.",
    "The data is 63 official rules from 20 saved City pages and PDFs, with 547 search terms in English and Spanish. 13 rules carry the City's own Spanish wording. Matching runs in the browser with no AI model, and a service worker keeps it working offline after the first visit.",
    { src: "/story/bin-it-right-home.webp", alt: "The Bin It Right home page: a search box with common item chips on the left, and every official rule grouped by destination on the right, Blue recycling cart 4 rules, Green organics cart 13 rules, Trash cart 8 rules", caption: "Every rule, grouped by where it goes.", width: 1600, height: 1000 },
    "It was built for the Rethinking Waste track at Arbiter Hacks V1. It is deployed, and the rules are dated: the saved pages are from November 17 and 18, 2026."
];

export default entry;
