import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "Slide Check finds the slides in a lecture deck that a student cannot read, before the lecture. It is for a teacher or TA checking a deck before class, and for a student handed a PDF who needs a version a screen reader can read.",
    "It reads each page with pdf.js and checks five things: text too small to read when projected, low contrast, pictures with no text alternative, a reading order that scrambles for a screen reader, and slides whose words exist only as a picture.",
    { src: "/story/slide-check-findings.webp", alt: "Slide 1 of the sample deck with problems: a box around a light grey title tagged 2.07:1, and a box around a footer tagged 12 pt", caption: "Slide 1 of the sample deck, with each finding marked.", width: 1280, height: 768 },
    "Contrast is measured from the slide rendered in the browser, so it carries an estimate label. The page also builds a plain text version of the deck, one heading per slide, ending with a section for the author that repeats each finding and its fix.",
    "The PDF never leaves the tab, and after the first visit the app and both sample decks work offline. 130 tests and 32 browser checks pass. It has not yet been tried on real lecture decks or with a real screen reader."
];

export default entry;
