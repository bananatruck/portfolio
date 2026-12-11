import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "Show Me Where checks a paragraph that cites sources against the sources themselves, and shows the exact source sentence behind every grade. If the model's quote is not a whole sentence found word for word in the source, the grade is thrown away and the app says cannot tell. I built it for SLAY HACKS 2026.",
    "The text is split into body and reference list, and the citation style is read from the list, numbered or APA author-year. For a reference with a DOI it reads open-access full text from Europe PMC, or the abstract from OpenAlex, capped at 120,000 characters.",
    "Each claim and one source go to a free OpenRouter model, and only free models, with ids ending in :free, are accepted. It must answer with a grade, one sentence copied from the source and a reason. The app keeps the grade only if the quote is whole sentences found in the source and shares a key word with the claim.",
    { src: "/story/show-me-where-verdicts.webp", alt: "Two graded claims beside their source paragraphs, with the matching source sentence highlighted and the model's reason in italics", caption: "Verdicts in the sample run.", width: 1160, height: 700 },
    "The sample run checks six claims against five sources, needs no key and is labelled synthetic. The live model call has not yet run with a real key."
];

export default entry;
