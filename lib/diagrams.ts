// System diagrams for the project pages. Each one is a small graph plus an
// ordered walk through it, so a reader can step through the design.
// Every statement here comes from the project's README.

export type DiagramNode = {
    id: string;
    label: string;
    /** A few words under the label. */
    note?: string;
    col: number;
    row: number;
    /** Shown when the node is selected. */
    detail: string;
};

export type DiagramEdge = { from: string; to: string; label?: string };

export type Diagram = {
    caption: string;
    cols: number;
    rows: number;
    nodes: DiagramNode[];
    edges: DiagramEdge[];
    /** The walk: which nodes light up at each step, and what happens there. */
    steps: { nodes: string[]; text: string }[];
};

export const diagrams: Record<string, Diagram> = {
    luyten: {
        caption: "How a change reaches the ledger. Workers can only propose, and the database refuses anything that skips a step.",
        cols: 5,
        rows: 3,
        nodes: [
            { id: "feed", label: "Bank feed", note: "bank lines, invoices", col: 0, row: 1, detail: "The feed has its own identity. It can add raw bank lines and invoices and nothing else: it can never propose or post." },
            { id: "workers", label: "Worker agents", note: "4 roles", col: 1, row: 1, detail: "Bookkeeper, Revenue, Credit & Risk and Consolidation. Each connects with its own identity and can only create Proposals." },
            { id: "proposal", label: "Proposal", note: "never moves a balance", col: 2, row: 1, detail: "A journal entry, bank match, revenue schedule, accrual, revaluation or elimination. A Proposal is a request. It changes nothing until it is ruled on." },
            { id: "redteam", label: "Red Team", note: "critiques every one", col: 2, row: 0, detail: "A second set of models attacks each Proposal before anyone rules on it." },
            { id: "advisor", label: "Advisor", note: "rules, in writing", col: 3, row: 1, detail: "The Chief Finance Advisor approves, rejects or amends each Proposal with a written rationale. It cannot propose, and no identity can approve its own Proposal." },
            { id: "cfo", label: "CFO", note: "needs your OK", col: 3, row: 2, detail: "Rulings at or above the materiality threshold, $10,000 by default, and every amendment wait here for a person to confirm or send back." },
            { id: "ledger", label: "Ledger", note: "SpacetimeDB module", col: 4, row: 1, detail: "Every write function checks who is calling. A jailbroken or confused agent gets a refusal from the database, whatever its prompt said. Money is stored as 64-bit integer minor units." },
            { id: "pack", label: "Board Pack", note: "drills down", col: 4, row: 2, detail: "Every number drills down to its journal lines, the Proposal behind them and the agent debate that produced it." },
        ],
        edges: [
            { from: "feed", to: "workers" },
            { from: "workers", to: "proposal" },
            { from: "proposal", to: "redteam" },
            { from: "redteam", to: "advisor" },
            { from: "advisor", to: "ledger", label: "under $10,000" },
            { from: "advisor", to: "cfo", label: "$10,000+" },
            { from: "cfo", to: "ledger" },
            { from: "ledger", to: "pack" },
        ],
        steps: [
            { nodes: ["feed"], text: "Bank lines and invoices arrive. The feed can only add raw records." },
            { nodes: ["workers", "proposal"], text: "A worker agent turns its input into a Proposal. Nothing has moved yet." },
            { nodes: ["redteam"], text: "The Red Team critiques the Proposal." },
            { nodes: ["advisor"], text: "The Advisor rules on it with a written rationale." },
            { nodes: ["cfo"], text: "Anything material, and every amendment, waits for the CFO." },
            { nodes: ["ledger"], text: "Only now does the database accept the write. It checks the caller on every one." },
            { nodes: ["pack"], text: "The Board Pack reads from the ledger, and every figure can be traced back." },
        ],
    },
    gates: {
        caption: "Three gates sit between a research agent and its paper. A number that cannot be traced does not get through.",
        cols: 5,
        rows: 2,
        nodes: [
            { id: "agent", label: "Research agent", note: "runs experiments", col: 0, row: 0, detail: "An autonomous scaffold that runs experiments and writes the first draft of a paper about them." },
            { id: "g1", label: "Gate 1", note: "execution validity", col: 1, row: 0, detail: "Did the code really run, and were the reported numbers produced by this run, not inherited, hardcoded or invented? This gate is implemented." },
            { id: "g2", label: "Gate 2", note: "source and result", col: 2, row: 0, detail: "Do the results agree with the literature the draft cites?" },
            { id: "g3", label: "Gate 3", note: "report validity", col: 3, row: 0, detail: "Does every number and citation in the manuscript trace back to something that exists?" },
            { id: "paper", label: "Manuscript", note: "only traced numbers", col: 4, row: 0, detail: "A metric reaches the paper only after it has been traced to a hashed execution run." },
            { id: "run", label: "Hashed run record", note: "what was measured", col: 1, row: 1, detail: "Each execution is recorded with a hash, so a reported metric can be matched to the run that produced it." },
        ],
        edges: [
            { from: "agent", to: "g1" },
            { from: "g1", to: "g2" },
            { from: "g2", to: "g3" },
            { from: "g3", to: "paper" },
            { from: "g1", to: "run" },
        ],
        steps: [
            { nodes: ["agent"], text: "The agent runs an experiment and reports a result." },
            { nodes: ["g1", "run"], text: "Gate 1 checks that the code ran and that the numbers came from that run, and records the run with a hash." },
            { nodes: ["g2"], text: "Gate 2 checks the results against the cited literature." },
            { nodes: ["g3"], text: "Gate 3 checks that every number and citation in the draft traces to something real." },
            { nodes: ["paper"], text: "Only what passed all three reaches the manuscript." },
        ],
    },
    launchguard: {
        caption: "From a repository to a reviewable pull request. Scanners and tests are the evidence, and the model only explains.",
        cols: 5,
        rows: 2,
        nodes: [
            { id: "repo", label: "Repository", note: "local path or GitHub URL", col: 0, row: 0, detail: "LaunchGuard starts from a local repository or a GitHub URL and never needs credentials up front." },
            { id: "detect", label: "Build detection", note: "how it is built", col: 1, row: 0, detail: "Works out how the project builds. V1 targets React/Vite, Next.js, FastAPI and Rust Axum." },
            { id: "scan", label: "Security scan", note: "Trivy + OSV-Scanner", col: 2, row: 0, detail: "Findings from both scanners are normalized into one schema. LaunchGuard reports what trusted scanners found and never claims a project is secure." },
            { id: "sandbox", label: "Sandbox", note: "rootless Podman", col: 3, row: 0, detail: "Builds run through rootless Podman in a staged workspace, so unknown code never runs on the host." },
            { id: "pr", label: "Pull request", note: "you approve it", col: 4, row: 0, detail: "A reviewable deployment pull request is the most privileged thing LaunchGuard ever produces. Credentials are asked for once, at publication." },
            { id: "model", label: "Local model", note: "Ollama, explains only", col: 3, row: 1, detail: "A local model can explain failures and suggest repairs. It cannot approve commands, credentials, publication or paid resources." },
            { id: "audit", label: "Audit record", note: "typed, versioned", col: 4, row: 1, detail: "Every stage writes a typed, versioned record. Nothing that changes the world happens without an approval bound to a content digest." },
        ],
        edges: [
            { from: "repo", to: "detect" },
            { from: "detect", to: "scan" },
            { from: "scan", to: "sandbox" },
            { from: "sandbox", to: "pr" },
            { from: "sandbox", to: "model" },
            { from: "pr", to: "audit" },
        ],
        steps: [
            { nodes: ["repo", "detect"], text: "Inspect the repository and work out how it builds." },
            { nodes: ["scan"], text: "Run Trivy and OSV-Scanner and put the findings into one schema." },
            { nodes: ["sandbox", "model"], text: "Build and test in a rootless sandbox. A local model may explain a failure." },
            { nodes: ["pr", "audit"], text: "Produce a pull request for a person to review, with every step on record." },
        ],
    },
    "kesh-boy": {
        caption: "Two applications and one link cable. React draws the console, a frame runs the core, and eight messages connect them.",
        cols: 4,
        rows: 2,
        nodes: [
            { id: "trigger", label: "Garchomp hold", note: "the secret", col: 0, row: 0, detail: "The trigger is on the page, but until the hold completes no emulator code, runtime or cartridge is downloaded." },
            { id: "overlay", label: "Console overlay", note: "lazy React import", col: 1, row: 0, detail: "A dynamic import with server rendering off. It owns the console, downloads, accessibility and touch controls." },
            { id: "manifest", label: "Cartridge manifest", note: "small JSON list", col: 2, row: 0, detail: "A build script lists the cartridges with their labels and sizes. If the list is empty, the console opens a file picker." },
            { id: "cache", label: "Cache Storage", note: "streamed, then cached", col: 3, row: 0, detail: "A selected cartridge streams with visible progress and is cached. A file you pick yourself never leaves the browser." },
            { id: "shell", label: "Console shell", note: "live hit areas", col: 1, row: 1, detail: "Every button is stored as pixel coordinates from the skin and converted to percentages, so the hit areas sit on the painted buttons at any size." },
            { id: "bridge", label: "postMessage bridge", note: "8 commands", col: 2, row: 1, detail: "Input, fast forward, volume, pause, reset, save state, load state and screenshot. Messages are accepted only from the expected origin and frame." },
            { id: "core", label: "Isolated frame", note: "EmulatorJS + mGBA", col: 3, row: 1, detail: "The frame only runs the game core. It is single-threaded, so the site needs no cross-origin isolation headers." },
            { id: "saves", label: "Save states", note: "IndexedDB, 6 slots", col: 0, row: 1, detail: "Six slots per cartridge. Each cartridge gets a stable game ID so saves never collide, and state files can be exported and imported." },
        ],
        edges: [
            { from: "trigger", to: "overlay" },
            { from: "overlay", to: "manifest" },
            { from: "manifest", to: "cache" },
            { from: "overlay", to: "shell" },
            { from: "shell", to: "bridge" },
            { from: "bridge", to: "core" },
            { from: "shell", to: "saves" },
        ],
        steps: [
            { nodes: ["trigger"], text: "Hold the Garchomp. Nothing about the console has loaded yet." },
            { nodes: ["overlay", "manifest"], text: "The overlay loads and fetches the cartridge list." },
            { nodes: ["cache"], text: "The chosen cartridge streams in, is cached, and is handed over as a temporary blob URL." },
            { nodes: ["shell"], text: "The shell draws the console and maps touch, mouse and keys to its buttons." },
            { nodes: ["bridge", "core"], text: "Each press crosses the bridge as a message, and the core in the frame runs the game." },
            { nodes: ["saves"], text: "Save states come back across the bridge and are stored per cartridge." },
        ],
    },
    "kesh-os": {
        caption: "One page of plain JavaScript: a window manager, a set of apps, and one data file they all read.",
        cols: 5,
        rows: 2,
        nodes: [
            { id: "switch", label: "K. switch", note: "CRT power off", col: 0, row: 0, detail: "The K. mark collapses the page to a single dot, like a CRT switching off, then hands over to the desktop." },
            { id: "boot", label: "Boot", note: "picks up from the dot", col: 1, row: 0, detail: "The desktop boots from the same dot the site collapsed into, then shows a lock screen and the desktop." },
            { id: "wm", label: "Window manager", note: "drag, resize, snap", col: 2, row: 0, detail: "Windows drag, resize and snap. The top bar and dock follow GNOME, and the window buttons follow macOS." },
            { id: "apps", label: "Apps", note: "files, terminal, music", col: 3, row: 0, detail: "PROJECT.EXE, Files with a case file per project, a terminal, Elsewhere, KESH_BOY, music, Scribble, a calculator, a system monitor, a camera, mail and settings." },
            { id: "pages", label: "Framed pages", note: "research, blog", col: 4, row: 0, detail: "Research and the blog open as windows that frame the real pages of this site. They load only where the host allows framing." },
            { id: "settings", label: "Settings", note: "kept in the browser", col: 2, row: 1, detail: "Wallpaper, accent, dock size, brightness, night mode and motion, stored locally." },
            { id: "data", label: "data.js", note: "one source of facts", col: 3, row: 1, detail: "Profile, projects, shelves, milestones and the playlist all live in one file. In the standalone template you change three files to make it yours." },
        ],
        edges: [
            { from: "switch", to: "boot" },
            { from: "boot", to: "wm" },
            { from: "wm", to: "apps" },
            { from: "apps", to: "pages" },
            { from: "settings", to: "wm" },
            { from: "data", to: "apps" },
        ],
        steps: [
            { nodes: ["switch", "boot"], text: "The site switches off and the desktop boots in its place." },
            { nodes: ["wm", "settings"], text: "The window manager sets up the bar, dock and windows from your saved settings." },
            { nodes: ["apps", "data"], text: "Apps open as windows and read their content from one data file." },
            { nodes: ["pages"], text: "Some windows frame real pages of this site." },
        ],
    },
    docweave: {
        caption: "Stateless workers share one PostgreSQL frontier. Adding workers adds throughput without adding load on any one host.",
        cols: 5,
        rows: 2,
        nodes: [
            { id: "seeds", label: "Seed URLs", note: "normalized, hashed", col: 0, row: 0, detail: "URLs are normalized and hashed, so the same page is never queued twice." },
            { id: "frontier", label: "Frontier", note: "PostgreSQL leases", col: 1, row: 0, detail: "SKIP LOCKED leases give at-least-once delivery without a separate queue service. A lease that expires is recovered, so a crashed worker loses nothing." },
            { id: "workers", label: "Workers", note: "stateless, many", col: 2, row: 0, detail: "Any number of identical workers take leases from the frontier." },
            { id: "limits", label: "Host limits", note: "shared crawl delay", col: 2, row: 1, detail: "Workers share one host limits table, so adding replicas cannot multiply the request rate against a host." },
            { id: "fetch", label: "Fetch", note: "SSRF checks", col: 3, row: 0, detail: "DNS and redirect validation guard against SSRF and DNS rebinding before a request goes out." },
            { id: "store", label: "Content store", note: "versions by hash", col: 4, row: 0, detail: "Content hashes make ingestion idempotent and keep each distinct version of a page for change detection." },
            { id: "metrics", label: "Observability", note: "Prometheus, Grafana, SSE", col: 4, row: 1, detail: "Structured JSON logs, Prometheus metrics, a provisioned Grafana dashboard, readiness checks, and live crawl progress over server-sent events." },
        ],
        edges: [
            { from: "seeds", to: "frontier" },
            { from: "frontier", to: "workers" },
            { from: "workers", to: "limits" },
            { from: "workers", to: "fetch" },
            { from: "fetch", to: "store" },
            { from: "store", to: "metrics" },
        ],
        steps: [
            { nodes: ["seeds", "frontier"], text: "URLs enter the frontier once each." },
            { nodes: ["workers"], text: "A worker leases a URL. If it crashes, the lease expires and another worker takes it." },
            { nodes: ["limits"], text: "Before fetching, the worker checks the shared delay for that host." },
            { nodes: ["fetch"], text: "The request is validated against SSRF and DNS rebinding, then sent." },
            { nodes: ["store", "metrics"], text: "The content is stored by hash, and the crawl reports its progress live." },
        ],
    },
    "pii-router": {
        caption: "Privacy decides where inference runs. The cloud model only ever sees placeholders.",
        cols: 5,
        rows: 2,
        nodes: [
            { id: "text", label: "Your text", note: "with personal data", col: 0, row: 0, detail: "A customer email, a patient note, an HR case: text you want help with but should not hand to a third party." },
            { id: "patterns", label: "Pattern detector", note: "no model involved", col: 1, row: 0, detail: "Marks emails, phone numbers, Luhn-valid card numbers, IBANs and more with deterministic rules." },
            { id: "nano", label: "Gemini Nano", note: "on device only", col: 1, row: 1, detail: "Finds names and addresses. It runs on the device and nothing it reads leaves it." },
            { id: "vault", label: "Placeholder vault", note: "page memory only", col: 2, row: 0, detail: "Personal details are swapped for placeholders such as [PERSON_1]. The mapping lives only in page memory." },
            { id: "guard", label: "Egress guard", note: "re-scans the payload", col: 3, row: 0, detail: "Re-scans the exact payload before anything is sent, and the screen shows character for character what crosses to the cloud." },
            { id: "cloud", label: "Cloud model", note: "redacted text only", col: 4, row: 0, detail: "Does the heavy writing on the redacted text. Light tasks such as a summary never leave the device at all." },
            { id: "restore", label: "Restore", note: "on device", col: 4, row: 1, detail: "The device puts the real values back into the answer." },
        ],
        edges: [
            { from: "text", to: "patterns" },
            { from: "patterns", to: "nano" },
            { from: "patterns", to: "vault" },
            { from: "vault", to: "guard" },
            { from: "guard", to: "cloud" },
            { from: "cloud", to: "restore" },
        ],
        steps: [
            { nodes: ["text"], text: "You paste text that contains personal data." },
            { nodes: ["patterns", "nano"], text: "Rules catch the structured details, and the on-device model catches names and addresses." },
            { nodes: ["vault"], text: "Each detail is swapped for a placeholder kept only in memory." },
            { nodes: ["guard"], text: "The outgoing payload is scanned again before it leaves." },
            { nodes: ["cloud"], text: "The cloud model writes on the redacted text." },
            { nodes: ["restore"], text: "The device restores the real values in the answer." },
        ],
    },
};
