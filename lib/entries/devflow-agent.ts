import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "DevFlow is a LangGraph agent for developer workflows. You paste a feature request and get a branch, a patch and a test summary, so a run is bounded and reviewable instead of an open chat.",
    "The graph runs five nodes: plan, checklist, execute, validate and summary. When validation fails, it loops back and tries again.",
    "A FastAPI app wraps the graph and a Next.js dashboard shows the runs. Model calls go through a router with DeepSeek and Kimi adapters, and the repository tools use git and a sandbox.",
    "Repository analysis uses Python's ast module, not tree-sitter.",
];

export default entry;
