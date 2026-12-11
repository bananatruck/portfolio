import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "DevFlow is a LangGraph agent for developer workflows. You paste a feature request and get a branch, a patch and a test summary, so a run is bounded and reviewable instead of an open chat.",
    "The graph runs five nodes: plan, checklist, execute, validate and summary. When validation fails, it loops back and tries again.",
    { src: "/story/devflow-agent-workflow.webp", alt: "Five steps in a row on DevFlow's landing page: Plan, Checklist, Execute, Validate, Summary", caption: "The loop, as the landing page shows it.", width: 1280, height: 800 },
    "A FastAPI app wraps the graph and a Next.js dashboard shows the runs. Model calls go through a router with DeepSeek and Kimi adapters, and the repository tools use Python's ast module, git and a sandbox.",
    { src: "/story/devflow-agent-stack.webp", alt: "A stack diagram: a Next.js dashboard above FastAPI and LangGraph, above LLM adapters, repository tools and PostgreSQL", caption: "The stack, from the same page.", width: 1280, height: 800 },
];

export default entry;
