import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "G.A.T.E.S. is a validity layer for autonomous research agents. It traces every metric an agent reports back to a hashed execution run before the number is allowed into a manuscript.",
    "It started with an audit of a live research scaffold. Experiment output was cut to 1,000 characters before any agent read it, and a run that crashed on every attempt was scored a perfect 1.0.",
    "Three gates sit between the run and the paper. The first checks that the code really ran and produced the numbers, the second checks the results against the cited source, and the third checks that every number and citation in the manuscript traces back to something real.",
    "diagram",
    "Experiments declare results through record_result, and a number typed in by hand is rejected. The gate has no runtime dependencies and imports nothing from the host scaffold.",
    "The site reports 15 reproducible agent-generated papers, 90%+ causal chain integrity, a 25-35% lift in unsupported claim detection, over 98% fewer repeated undetected failures and a false positive flag rate under 10%. Gate 1 is implemented, gates 2 and 3 are designed, and the paper is pending peer review.",
];

export default entry;
