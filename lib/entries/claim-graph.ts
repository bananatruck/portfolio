import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "Claim Graph finds the claims in a research agent's draft that rest on nothing, on a superseded experiment, or on a number the cited run never produced. It is for the person who signs the paper and has to catch these before a reviewer does.",
    "It reads the Markdown draft and the agent's JSON Lines run log into one Relate graph. A sentence is checked when it has a number, a comparison word, a citation or a run link, and that rule is one replaceable function in src/classify.rs.",
    "Every answer is a Cypher query against the reopened store, opened read-only. The commands are ingest, unsupported, explain, trace, audit, query and dump.",
    { src: "/story/claim-graph-explain.webp", alt: "Terminal output of claim-graph explain for claim C2, showing three supporting paths to experiment E1 and the subtraction behind 6.1 points", caption: "Explaining one claim.", width: 1600, height: 575 },
    "In that run, the 6.1 points in the claim trace to run r-002 at 0.713 minus run r-001 at 0.652. On the messy sample store, audit reports 2 of 8 claims with no path to a completed run or a cited source, and 5 findings in all.",
    { src: "/story/claim-graph-unsupported.webp", alt: "Terminal output of claim-graph unsupported listing four claims with no path to a run or source", caption: "Unsupported claims.", width: 1600, height: 358 },
    "Table rows, images and code are skipped, and sentence splitting is heuristic. The sample inputs are synthetic.",
];

export default entry;
