import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "Triage Desk drafts the triage note for a new issue, and every claim in it points to the lines or the earlier issue it rests on. It is for an open source maintainer with a pile of new issues and one evening.",
    "A small pipeline of agent steps classifies the issue, investigates with four tools over the code and earlier issues, judges up to three likely duplicates picked by BM25, and drafts labels and a first reply. Every model reply is checked against a typed schema, and an invalid one goes back with the exact errors.",
    "Between the steps sits a deterministic checker. A claim passes only if its quote appears at the cited lines and every code name, number, path and issue number it mentions appears in what it cites. In the sample, the model claims a MAX_DELAY cap that is not in the code; the checker rejects it, and the corrected claim passes.",
    "The draft reply is held to the same rule. If it still fails after one retry, the note says Do not post as is, and the app never posts anything itself.",
    "I built it for the Zyrelyx Global AI Hackathon. Everything except the model's text is plain TypeScript with no runtime dependencies. The checker proves where a claim comes from, not that its reasoning is right, and the demo replays a scripted sample rather than a real model."
];

export default entry;
