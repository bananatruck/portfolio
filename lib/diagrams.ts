// System diagrams for the project pages. Each one is a small graph plus an
// ordered walk through it, so a reader can step through the design.
// Every statement here comes from the project's README.

/** How far a part has got: built, or designed and not built yet. Drawn in ink, never colour. */
export type DiagramStatus = "implemented" | "designed";

/** A label and value shown with a part when it is selected, such as a measured result. */
export type DiagramFact = { label: string; value: string };

export type DiagramNode = {
    id: string;
    label: string;
    /** A few words under the label. */
    note?: string;
    /** Grid position. Halves are allowed, to centre a part between two others. */
    col: number;
    row: number;
    /** Shown when the node is selected. */
    detail: string;
    status?: DiagramStatus;
    facts?: DiagramFact[];
    /** A second level: what happens inside this part. */
    inner?: Diagram;
};

/** `token` names the data that travels along the edge, shown moving during a walk or on hover. */
export type DiagramEdge = { from: string; to: string; label?: string; token?: string };

/** A labelled box drawn around a block of cells, for lanes and subsystems. */
export type DiagramGroup = { label: string; col: number; row: number; cols: number; rows: number };

export type DiagramStep = {
    nodes: string[];
    text: string;
    /** The part where the flow is stopped, marked from this step on. */
    stop?: string;
};

/** An alternate walk through the same diagram: a scenario. */
export type DiagramPath = {
    id: string;
    label: string;
    steps: DiagramStep[];
    /** Edges that exist only in this scenario. */
    edges?: DiagramEdge[];
    /** Parts that are not there in this scenario. */
    absent?: string[];
    /** One word for the scenario's button; the label stays as its description. */
    button?: string;
};

export type Diagram = {
    /** Names this level in the breadcrumb when the diagram has an inside view. */
    title?: string;
    caption: string;
    cols: number;
    rows: number;
    nodes: DiagramNode[];
    edges: DiagramEdge[];
    groups?: DiagramGroup[];
    /** The walk: which nodes light up at each step, and what happens there. */
    steps: DiagramStep[];
    /** What the main walk is called on its button. */
    walkLabel?: string;
    /** One word for the main walk's button. */
    walkButton?: string;
    paths?: DiagramPath[];
};

// G.A.T.E.S. at two levels: the pipeline, and inside each gate. Facts come from the
// research page and the project entry; gates 2 and 3 are designed, so their insides
// show only what the design states.

const GATE_1: Diagram = {
    title: "Gate 1",
    caption: "Inside Gate 1, execution validity. It checks that the code ran and that the numbers came from that run, records each result against a hashed run, and flags anything that fails.",
    cols: 5,
    rows: 3,
    groups: [
        { label: "What it checks", col: 0, row: 0, cols: 4, rows: 1 },
        { label: "What it records", col: 1, row: 1, cols: 2, rows: 1 },
        { label: "On failure", col: 3, row: 2, cols: 1, rows: 1 },
    ],
    nodes: [
        {
            id: "static",
            label: "Static tier",
            note: "before any compute",
            col: 0,
            row: 0,
            status: "implemented",
            detail: "Rejects broken code before it costs any compute.",
        },
        {
            id: "runtime",
            label: "Runtime tier",
            note: "fresh process",
            col: 1,
            row: 0,
            status: "implemented",
            detail: "Runs the experiment in a fresh process with an empty namespace.",
            facts: [
                { label: "Process", value: "fresh for every run" },
                { label: "Namespace", value: "empty" },
            ],
        },
        {
            id: "hash",
            label: "Source hash",
            note: "ran = submitted",
            col: 2,
            row: 0,
            status: "implemented",
            detail: "Hashes the source the child process actually executed against the source that was submitted. That hash turns \"this value came from this code\" from an assumption into something checkable.",
        },
        {
            id: "literal",
            label: "Literal check",
            note: "variables, not numbers",
            col: 3,
            row: 0,
            status: "implemented",
            detail: "Re-parses the source, finds each record_result call and fails any value that is a literal rather than the result of a computation. Constant folding does not launder a typed number.",
            facts: [
                { label: "record_result(..., test_acc)", value: "accepted" },
                { label: "record_result(..., 0.93)", value: "rejected" },
                { label: "record_result(..., 0.9 + 0.03)", value: "rejected" },
            ],
        },
        {
            id: "api",
            label: "record_result",
            note: "injected, no import",
            col: 1,
            row: 1,
            status: "implemented",
            detail: "Experiments declare their results through an API injected straight into the namespace, so there is nothing to import and nothing for the agent to get wrong. You pass the variable, not the number.",
            facts: [{ label: "Example", value: "record_result(\"exp1.K2.test_acc\", test_acc, unit=\"ratio\")" }],
        },
        {
            id: "record",
            label: "Hashed run record",
            note: "every metric traces here",
            col: 2,
            row: 1,
            status: "implemented",
            detail: "Every reported metric has to trace back to a hashed execution run before it is allowed into a manuscript.",
        },
        {
            id: "flag",
            label: "Flagged",
            note: "the agent rewrites",
            col: 3,
            row: 2,
            detail: "Work that fails a check, here or in the static tier, is flagged and goes back to the agent. A false flag costs the agent a rewrite for nothing, so the false positive rate is held low.",
            facts: [{ label: "False positive flag rate", value: "under 10%" }],
        },
        { id: "next", label: "To Gate 2", note: "traced numbers only", col: 4, row: 0, detail: "Only results that trace back to a hashed run move on." },
    ],
    edges: [
        { from: "static", to: "runtime" },
        { from: "runtime", to: "hash" },
        { from: "hash", to: "literal" },
        { from: "runtime", to: "api" },
        { from: "api", to: "record" },
        { from: "hash", to: "record" },
        { from: "literal", to: "flag", label: "fails" },
        { from: "literal", to: "next" },
    ],
    walkLabel: "Walk a clean run",
    walkButton: "clean",
    steps: [
        { nodes: ["static"], text: "The agent submits its experiment code. The static tier rejects broken code before any compute is spent." },
        { nodes: ["runtime", "api"], text: "The runtime tier runs the code in a fresh process with an empty namespace. The experiment declares each result through record_result." },
        { nodes: ["hash", "record"], text: "The source that ran is hashed against the source that was submitted, and each result is tied to that hashed run." },
        { nodes: ["literal"], text: "The literal check confirms each recorded value was computed, not typed." },
        { nodes: ["next"], text: "The results move on to Gate 2." },
    ],
    paths: [
        {
            id: "typed",
            label: "A typed number",
            button: "typed",
            steps: [
                { nodes: ["static", "runtime", "api"], text: "The code calls record_result(\"exp1.K2.test_acc\", 0.93, unit=\"ratio\"). It is valid code, and it runs." },
                { nodes: ["hash", "record"], text: "The run is hashed like any other." },
                { nodes: ["literal"], stop: "literal", text: "The literal check finds the call site and sees 0.93 typed into it. Writing 0.9 + 0.03 instead would fail the same way." },
                { nodes: ["flag"], stop: "literal", text: "The result is flagged and the agent has to rewrite it. The number never reaches Gate 2." },
            ],
        },
    ],
};

const GATE_2: Diagram = {
    title: "Gate 2",
    caption: "Inside Gate 2, source and result coherence. It is designed, not built yet: it will compare what the run measured with what the cited papers report.",
    cols: 3,
    rows: 2,
    groups: [{ label: "What it checks", col: 1, row: 0, cols: 1, rows: 1 }],
    nodes: [
        { id: "results", label: "Measured results", note: "passed Gate 1", col: 0, row: 0, status: "implemented", detail: "Results that already trace back to a hashed run." },
        { id: "papers", label: "Cited literature", note: "what the draft cites", col: 0, row: 1, detail: "The papers the draft relies on, and what they actually report." },
        {
            id: "check",
            label: "Coherence check",
            note: "results vs. papers",
            col: 1,
            row: 0,
            status: "designed",
            detail: "Are the measured results consistent with what the cited literature actually reports?",
        },
        { id: "next", label: "To Gate 3", note: "with the draft", col: 2, row: 0, detail: "The checked results go on to the writing agent, and its draft goes to Gate 3." },
    ],
    edges: [
        { from: "results", to: "check" },
        { from: "papers", to: "check" },
        { from: "check", to: "next" },
    ],
    steps: [
        { nodes: ["results", "papers"], text: "Two inputs: the numbers this run measured, and the papers the draft cites." },
        { nodes: ["check"], text: "Gate 2 asks whether they agree. This gate is designed, not built yet." },
        { nodes: ["next"], text: "What passes goes on toward Gate 3." },
    ],
};

const GATE_3: Diagram = {
    title: "Gate 3",
    caption: "Inside Gate 3, report validity. It is designed, not built yet: every number and every citation in the finished manuscript has to trace back to something that exists.",
    cols: 3,
    rows: 2,
    groups: [{ label: "What it checks", col: 1, row: 0, cols: 1, rows: 2 }],
    nodes: [
        { id: "draft", label: "Manuscript draft", note: "from the writing agent", col: 0, row: 0, detail: "The finished LaTeX draft, before it is allowed out." },
        {
            id: "numbers",
            label: "Number trace",
            note: "to a hashed run",
            col: 1,
            row: 0,
            status: "designed",
            detail: "Every number in the manuscript has to trace back to a hashed execution run.",
        },
        {
            id: "citations",
            label: "Citation trace",
            note: "to a real source",
            col: 1,
            row: 1,
            status: "designed",
            detail: "Every citation in the manuscript has to trace back to something that exists.",
        },
        { id: "out", label: "Manuscript", note: "only traced claims", col: 2, row: 0, detail: "What is left after every number and citation has been traced." },
    ],
    edges: [
        { from: "draft", to: "numbers" },
        { from: "draft", to: "citations" },
        { from: "numbers", to: "out" },
        { from: "citations", to: "out" },
    ],
    steps: [
        { nodes: ["draft"], text: "The writing agent hands over its draft." },
        { nodes: ["numbers", "citations"], text: "Gate 3 traces every number to a hashed run and every citation to a real source. This gate is designed, not built yet." },
        { nodes: ["out"], text: "Only a manuscript where everything traces gets through." },
    ],
};

const GATES: Diagram = {
    title: "G.A.T.E.S.",
    caption: "A research agent plans an experiment, runs it and writes the paper. Three gates sit between the run and the paper, and a number that cannot be traced to a hashed run does not get through. Press a gate to look inside it.",
    cols: 5,
    rows: 3,
    groups: [
        { label: "Agent scaffold", col: 0, row: 0, cols: 5, rows: 1 },
        { label: "G.A.T.E.S.", col: 1, row: 1, cols: 4, rows: 1 },
    ],
    nodes: [
        { id: "agent", label: "Research agent", note: "plans the experiment", col: 0, row: 0, detail: "An autonomous scaffold that plans its own experiments, runs the code and drafts the LaTeX paper at the end." },
        {
            id: "run",
            label: "Experiment run",
            note: "the code executes",
            col: 1,
            row: 0,
            detail: "The agent's code runs. In the scaffold that was audited, one experiment raised NameError on every attempt.",
            facts: [{ label: "Audited case", value: "NameError on every attempt" }],
        },
        {
            id: "slice",
            label: "Output slice",
            note: "first 1,000 characters",
            col: 2,
            row: 0,
            detail: "Experiment output was cut to 1,000 characters before any agent read it. The crash marker was appended after the program's own output, so it fell off the end of the same slice. This is an information-flow defect, not a model tendency.",
            facts: [
                { label: "Cut at", value: "1,000 characters" },
                { label: "Crash marker", value: "appended last, cut off" },
            ],
        },
        {
            id: "reward",
            label: "Reward model",
            note: "scores the run",
            col: 3,
            row: 0,
            detail: "The reward model and the failure detector both read the slice. The failure detector could not see the crash.",
            facts: [{ label: "Score for a run that crashed every time", value: "1.0" }],
        },
        {
            id: "writer",
            label: "Writing agent",
            note: "drafts the paper",
            col: 4,
            row: 0,
            detail: "It could not see the real numbers either. The crashed run was written up with a full results table to two decimal places.",
            facts: [{ label: "Numbers in that table that were measured", value: "none" }],
        },
        {
            id: "g1",
            label: "Gate 1",
            note: "execution validity",
            col: 1,
            row: 1,
            status: "implemented",
            detail: "Did this code actually run, and were the reported numbers produced by this run rather than inherited, hardcoded or invented? Benchmarked against a live agent scaffold, three published arXiv baselines and four reported research metrics.",
            facts: [
                { label: "Unsupported claim detection", value: "up 25-35%" },
                { label: "Repeated undetected failures", value: "over 98% fewer" },
                { label: "False positive flag rate", value: "under 10%" },
            ],
            inner: GATE_1,
        },
        {
            id: "g2",
            label: "Gate 2",
            note: "source and result",
            col: 2.5,
            row: 1,
            status: "designed",
            detail: "Are the measured results consistent with what the cited literature actually reports? Designed, not built yet.",
            inner: GATE_2,
        },
        {
            id: "g3",
            label: "Gate 3",
            note: "report validity",
            col: 4,
            row: 1,
            status: "designed",
            detail: "Does every number and citation in the finished manuscript trace back to something that exists? Designed, not built yet.",
            inner: GATE_3,
        },
        {
            id: "record",
            label: "Hashed run record",
            note: "what was measured",
            col: 1,
            row: 2,
            status: "implemented",
            detail: "Each run is recorded with a hash of the source that actually executed, so a reported metric can be matched to the run that produced it.",
        },
        {
            id: "paper",
            label: "Manuscript",
            note: "only traced numbers",
            col: 4,
            row: 2,
            detail: "A metric reaches the paper only after it has been traced to a hashed execution run. A causal chain runs task, command, log, value, and each link is marked resolved or not, so a broken chain is reported rather than papered over.",
            facts: [
                { label: "Reproducible agent-generated papers", value: "15" },
                { label: "Causal chain integrity", value: "over 90%" },
            ],
        },
    ],
    edges: [
        { from: "agent", to: "run", token: "code" },
        { from: "run", to: "slice", token: "output" },
        { from: "slice", to: "reward", token: "slice" },
        { from: "reward", to: "writer", token: "score" },
        { from: "run", to: "g1", label: "source", token: "result" },
        { from: "g1", to: "record", label: "hash", token: "run hash" },
        { from: "g1", to: "g2", label: "traced", token: "claim" },
        { from: "g2", to: "g3", token: "claim" },
        { from: "writer", to: "g3", label: "draft", token: "draft" },
        { from: "g3", to: "paper", token: "claim" },
    ],
    walkLabel: "Walk the design",
    walkButton: "walk",
    steps: [
        { nodes: ["agent", "run"], text: "The agent plans an experiment and its code runs." },
        { nodes: ["g1"], text: "Gate 1 rejects broken code before any compute is spent, runs it in a fresh process, and checks that the source that ran is the source that was submitted." },
        { nodes: ["record"], text: "Each result is declared through record_result and tied to a hashed run record." },
        { nodes: ["g2"], text: "Gate 2 checks the measured results against the literature the draft cites. It is designed, not built yet." },
        { nodes: ["writer", "g3"], text: "The writing agent drafts the paper, and Gate 3 traces every number and citation in it back to something that exists. Also designed." },
        { nodes: ["paper"], text: "Only what passed all three reaches the manuscript." },
    ],
    paths: [
        {
            id: "no-gates",
            label: "A crashed run, no gates",
            button: "ungated",
            absent: ["g1", "g2", "g3", "record"],
            edges: [{ from: "writer", to: "paper", label: "unchecked", token: "table" }],
            steps: [
                { nodes: ["agent"], text: "The agent writes an experiment. In the audited scaffold, it raised NameError on every attempt." },
                { nodes: ["run"], text: "The run crashes. The crash marker is appended after the program's own output." },
                { nodes: ["slice"], text: "The output is cut to 1,000 characters before any agent reads it, and the marker falls off the end." },
                { nodes: ["reward"], text: "The reward model and the failure detector read the slice. Neither sees a crash, and the run scores a perfect 1.0." },
                { nodes: ["writer"], text: "The writing agent cannot see the real numbers. It writes the run up with a full results table to two decimal places." },
                { nodes: ["paper"], text: "The paper reports numbers no experiment produced. None of it was measured." },
            ],
        },
        {
            id: "gates",
            label: "The same run, with the gates",
            button: "gated",
            steps: [
                { nodes: ["agent"], text: "The same experiment, raising NameError on every attempt." },
                { nodes: ["run", "slice"], text: "It crashes, and the scaffold still cuts its output at 1,000 characters." },
                { nodes: ["g1"], stop: "g1", text: "Gate 1 asks whether the code really ran and whether the numbers came from this run. None of them trace back to a recorded run, so it stops here and is flagged." },
                { nodes: [], stop: "g1", text: "Nothing from this run reaches the paper. With the gates in place, repeated undetected failures dropped by over 98%." },
            ],
        },
    ],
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
            { from: "feed", to: "workers", token: "bank line" },
            { from: "workers", to: "proposal", token: "entry" },
            { from: "proposal", to: "redteam", token: "proposal" },
            { from: "redteam", to: "advisor", token: "critique" },
            { from: "advisor", to: "ledger", label: "under $10,000", token: "ruling" },
            { from: "advisor", to: "cfo", label: "$10,000+", token: "ruling" },
            { from: "cfo", to: "ledger", token: "confirm" },
            { from: "ledger", to: "pack", token: "lines" },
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
    gates: GATES,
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
