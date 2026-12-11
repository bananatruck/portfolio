import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "Claim Graph finds the claims in a research agent's draft that rest on nothing, on a superseded experiment, or on a number the cited run never produced. It is for the person who signs the paper and has to catch these before a reviewer does.",
    "It reads the Markdown draft and the agent's JSON Lines run log into one Relate graph. A sentence is checked when it has a number, a comparison word, a citation or a run link, and that rule is one replaceable function in src/classify.rs.",
    "Every answer is a Cypher query against the reopened store, opened read-only. It has seven commands, from ingest to audit.",
    "In one run, the 6.1 points in a claim trace to run r-002 at 0.713 minus run r-001 at 0.652. On the messy sample store, audit reports 2 of 8 claims with no path to a completed run or a cited source, and 5 findings in all.",
    { src: "/story/claim-graph-audit.webp", alt: "Terminal output of claim-graph audit on the messy sample store: unsupported claims, a broken reference, a claim on a superseded experiment, a figure the run did not produce, and 5 findings.", caption: "The audit, 5 findings.", width: 1600, height: 854 },
    "Table rows, images and code are skipped, and sentence splitting is heuristic. All inputs are synthetic, written by hand, and the cited works do not exist."
];

export default entry;
