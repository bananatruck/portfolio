import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "agent-receipts checks a coding agent's report against local Git evidence and supplied command logs. Each statement comes back confirmed, contradicted or not checkable, with the evidence shown.",
    "Run on its own git history, it confirmed 4 statements, contradicted 2 and could not check 2. Statements follow a fixed grammar: a commit exists, a file exists, the tree is clean, tests ran with N passed, pushed or not pushed, only these files touched.",
    "It reads the local repository only, runs offline and never executes anything written in the report.",
    { src: "/story/agent-receipts-report.webp", alt: "A table of report lines with statement, check, verdict and evidence columns, ending in a summary of 2 confirmed, 2 contradicted and 3 not checkable", caption: "A synthetic report, checked.", width: 1600, height: 206 },
    "A test count needs a captured log for cargo test, pytest, vitest or jest, and without one it stays not checkable. Exit code 1 means a contradiction. It is a Rust command line tool, and --json emits schema version 1."
];

export default entry;
