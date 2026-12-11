import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "Bin It Right answers which bin an item goes in for Long Beach residents. It gives the City's own published rule word for word, with a link and the date the page was saved.",
    "The City's rules are spread across bilingual PDF flyers and more than a dozen web pages, and generic recycling tools can contradict them. Long Beach sends products labeled compostable to the trash, not the green cart.",
    { src: "/story/bin-it-right-answer.webp", alt: "The answer panel for glass bottles and jars: Blue recycling cart, with the City's quoted rule and its source", caption: "An answer, quoted from the City.", width: 1600, height: 1000 },
    "The data is 63 official rules from 20 saved City pages and PDFs, with 547 search terms in English and Spanish. Matching runs in the browser with no AI model, and a service worker keeps it working offline after the first visit.",
    "It was built for the Rethinking Waste track at Arbiter Hacks V1, and it is working and deployed.",
];

export default entry;
