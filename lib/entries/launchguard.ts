import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "LaunchGuard is a local-first deployment tool for unfinished projects. It inspects a local repository or a GitHub URL, works out how the project is built, scans it, tests it in an isolated environment and opens a reviewable deployment pull request.",
    "Every stage produces a typed, versioned record, and nothing that changes the world happens without an approval tied to a content digest. Credentials are asked for once, at publication. Trivy and OSV-Scanner findings are normalized into one schema, and builds run in a rootless Podman container.",
    "diagram",
    "There are two tracks. One needs only the binary and gets you to a reviewable deployment, and the other adds a local proof when a container runtime is available.",
    { src: "/story/launchguard-tracks.webp", alt: "The landing page section with a Deploy track card and a Verify track card", caption: "The two tracks.", width: 1280, height: 800 },
    "Phases 1 and 2 are complete. Phase 1 classified 40 of 40 supported fixtures correctly, and Phase 2 produced a schema-valid execution plan for 40 of 40. Phase 3 is next.",
];

export default entry;
