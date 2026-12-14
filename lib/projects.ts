// Every project on the site lives here: the projects section, the modal,
// the terminal commands and the /projects/<slug> info pages all read this list.
// Copy is taken from each project's README. Keep it factual.
// Order comes from each entry's `complexity` score, not from its place in this file.

export type ProjectCategory = "Hackathon" | "Research" | "Tool" | "Web" | "App";

export type ProjectStatus = "Live" | "Released" | "Prototype" | "In progress" | "Archived";

export type ProjectSection = {
    title: string;
    body: string;
};

export type Project = {
    slug: string;
    /**
     * 1 to 100: how complex and how complete the project is. The site sorts by this,
     * highest first, so the order never depends on where an entry sits in this file.
     * Weigh system depth, scale, tests and proof (awards, papers, live users).
     */
    complexity: number;
    title: string;
    /** One line for cards. */
    tagline: string;
    /** Two or three sentences for the modal and the info page. */
    description: string;
    year: string;
    category: ProjectCategory;
    status?: ProjectStatus;
    /** Only for real awards. */
    award?: string;
    /** Hackathon or challenge the project was built for. */
    event?: string;
    eventUrl?: string;
    /** For example "a team of three". */
    team?: string;
    tags: string[];
    github?: string;
    /** Live site or demo. Paths that start with "/" stay on this site. */
    demo?: string;
    demoLabel?: string;
    devpost?: string;
    image?: string;
    imageAlt?: string;
    /** A short clip of the real thing (16:10 H.264 mp4, under 450 KB) that plays over the cover on hover. */
    clip?: string;
    /** True when the demo can be shown in an iframe on the info page. */
    embeddable?: boolean;
    /** Three or four blocks: the problem, what it does, how it works, status. */
    sections: ProjectSection[];
    featured?: boolean;
};

export const CATEGORIES: { label: string; value: ProjectCategory }[] = [
    { label: "Hackathons", value: "Hackathon" },
    { label: "Research", value: "Research" },
    { label: "Tools", value: "Tool" },
    { label: "Web", value: "Web" },
    { label: "Apps", value: "App" },
];

const unsorted: Project[] = [
    {
        slug: "luyten",
        clip: "/project-previews/clips/luyten.mp4",
        complexity: 98,
        title: "Luyten",
        tagline: "Finance agents close a startup's books but can only propose. An Advisor agent rules and the CFO confirms.",
        description:
            "Luyten is automated finance for 10x growth startups. Worker agents run the monthly close for a group of companies in more than one currency, but they can only propose changes. A Chief Finance Advisor agent rules on every Proposal with a written rationale, anything material waits for the CFO's one-click confirmation, and the database itself enforces that gate.",
        year: "2026",
        category: "Hackathon",
        status: "Live",
        award: "Winner, SpacetimeDB sponsor track",
        event: "Cal Hacks 13.0",
        team: "a team of three",
        tags: ["SpacetimeDB", "SvelteKit", "TypeScript", "Tailwind CSS", "Multi-agent", "MCP"],
        github: "https://github.com/3nvyx/luyten",
        demo: "https://3nvyx.github.io/luyten/",
        demoLabel: "launch",
        image: "/project-previews/luyten.webp",
        imageAlt: "The Luyten landing page: automated finance for 10x growth startups, above a preview of the CFO dashboard",
        embeddable: true,
        sections: [
            {
                title: "The problem",
                body: "Every month a finance team stops and closes the books, and at a growing startup that still takes about ten days. Most of it is work a machine could do: matching deposits to invoices, accruing late bills, rebuilding revenue schedules, revaluing foreign-currency balances. Agents can do most of it, but no CFO will let a model post straight to the general ledger when nobody can see what it did or stop it first.",
            },
            {
                title: "Propose, critique, rule, confirm",
                body: "Worker agents (Bookkeeper, Revenue, Credit & Risk, Consolidation) create Proposals: journal entries, bank matches, revenue schedules, accruals, revaluations, eliminations. A Proposal never moves a balance. A Red Team on Grok and then Gemini critiques each one, the Chief Finance Advisor approves, rejects or amends it with a written rationale, and every ruling at or above the materiality threshold, plus every amendment, waits in the CFO's queue.",
            },
            {
                title: "How it works",
                body: "The ledger is a SpacetimeDB module and every reducer checks the caller's identity, so the approval gate lives in the database instead of a prompt. Each agent role connects with its own identity, and an agent that ignores its instructions gets a refusal. The CFO app is SvelteKit, a pure double-entry engine handles posting, FX and consolidation, and every number in the Board Pack drills down to its journal lines, the Proposal and the agent debate behind it.",
            },
            {
                title: "What one close does",
                body: "The demo group is a US parent and a UK subsidiary with problems planted in the books. Closing September matches 9 vendor payments to their bills in one Proposal and leaves the weak customer matches for a person. It rebuilds a missing 12-month revenue schedule for a $26,400 contract, fully reserves $48,000 owed by a customer whose owner is in a bankruptcy plan, revalues the UK loan at the closing rate, and eliminates the $245,000 the two companies owe each other.",
            },
            {
                title: "Why you can trust it",
                body: "Worker agents can never post: only the Advisor identity may commit a Proposal. The Advisor cannot propose, and no identity can approve a Proposal it wrote. Rulings at or above the materiality threshold, $10,000 by default, and every amendment post only after the CFO confirms. Money is stored as 64-bit integer minor units, and every conversion rounds the same way in the database and in the accounting engine.",
            },
            {
                title: "Testing it",
                body: "1,085 tests pass across the workspace, 156 of them for the ledger engine alone. CI runs every database gate and refusal against a real SpacetimeDB on every pull request, so an agent that is jailbroken, hallucinates or ignores its instructions is shown to get a refusal.",
            },
            {
                title: "The demo",
                body: "The demo runs end to end with zero API keys: scripted agents drive the real accounting engines through the same identities and reducers as live ones. A full close against live models cost $4.92.",
            },
        ],
    },
    {
        slug: "gates",
        clip: "/project-previews/clips/gates.mp4",
        complexity: 96,
        title: "G.A.T.E.S.",
        tagline: "A validity layer that traces every number a research agent reports back to a hashed execution run.",
        description:
            "A portable validity layer for autonomous research agents. It traces every reported metric to a hashed execution run, raising unsupported claim detection 25-35% and cutting repeated undetected failures by over 98%. Paper pending peer review.",
        year: "2026",
        category: "Research",
        status: "In progress",
        tags: ["Python", "Research", "AI Agents", "LaTeX", "Validation"],
        demo: "/research",
        demoLabel: "research",
        image: "/project-previews/gates.webp",
        imageAlt: "The G.A.T.E.S. section of the research page: the three gates and the measured results",
        sections: [
            {
                title: "The problem",
                body: "Autonomous research scaffolds regularly publish numbers their experiments never produced. In the scaffold we audited, experiment output was cut to 1,000 characters before any agent read it, and the crash marker fell off the end of the same slice. A run that crashed on every attempt was scored a perfect 1.0 and written up with a full results table.",
            },
            {
                title: "What it does",
                body: "G.A.T.E.S. treats that as an information-flow defect, not a model tendency, so it closes it with plumbing instead of prompting. Three gates sit between the agent and the paper: did the code really run and produce these numbers, do the results agree with the cited literature, and does every number and citation in the manuscript trace back to something that exists. Gate 1, execution validity, is implemented; gates 2 and 3 are designed.",
            },
            {
                title: "Results",
                body: "15 reproducible agent-generated papers, 90%+ causal chain integrity, a 25-35% lift in unsupported claim detection, over 98% fewer repeated undetected failures, and a false positive flag rate under 10%.",
            },
            {
                title: "Status",
                body: "The paper is pending peer review. The research page has the full write-up, with interactive demos of the truncation bug and the gate pipeline.",
            },
        ],
    },
    {
        slug: "launchguard",
        clip: "/project-previews/clips/launchguard.mp4",
        complexity: 92,
        title: "LaunchGuard",
        tagline: "Audit a repo, test it in a rootless sandbox and get a deployment pull request you can review.",
        description:
            "Local-first deployment intelligence platform. Audits security with Trivy and OSV-Scanner, simulates rootless Podman OCI sandboxes, and generates reviewable PRs. Verified 40/40 fixture suite.",
        year: "2026",
        category: "Tool",
        status: "In progress",
        tags: ["Rust", "Podman", "OCI", "Security", "Trivy", "Tauri"],
        github: "https://github.com/bananatruck/launchguard",
        demo: "https://bananatruck.github.io/launchguard/",
        demoLabel: "visit",
        image: "/project-previews/launchguard.webp",
        imageAlt: "The LaunchGuard site: ship with proof, not guesswork, next to a terminal running launchguard audit",
        embeddable: true,
        sections: [
            {
                title: "The problem",
                body: "Getting an unfinished project online means knowing how it builds, what its dependencies expose and whether it actually runs, ideally without executing unknown code on your own machine or handing a service your credentials up front.",
            },
            {
                title: "What it does",
                body: "LaunchGuard inspects a local repository or GitHub URL, works out how the project is built, normalizes Trivy and OSV-Scanner findings into one schema, tests it in an isolated environment, can use a local model through Ollama to explain failures, and generates a reviewable deployment pull request. That pull request is the most privileged thing it ever produces.",
            },
            {
                title: "How it works",
                body: "A Rust engine drives both the CLI and a Tauri desktop app through the same typed events. Every stage writes a typed, versioned record, and nothing that changes the world happens without an approval bound to a content digest. Builds run through rootless Podman (Podman Machine on macOS and Windows) in a staged workspace, and credentials are asked for once, at publication.",
            },
            {
                title: "Status",
                body: "Phases 1 and 2 audit and plan only: they report what trusted scanners found and what LaunchGuard proposes to run, and never claim a project is secure. V1 targets React/Vite, Next.js, FastAPI and Rust Axum projects, with Cloudflare Pages and Render configuration.",
            },
        ],
    },
    {
        slug: "kesh-boy",
        complexity: 80,
        title: "KESH_BOY",
        tagline: "A Game Boy Advance hidden inside this site: a custom console around an mGBA core, with save states and touch controls.",
        description:
            "KESH_BOY is the second application inside this portfolio. Hold the Garchomp in the Elsewhere section and a Game Boy Advance opens over the page. React draws the whole console, an mGBA core runs in an isolated frame, and a small message bridge connects the two. Nothing about it loads until you find it.",
        year: "2026",
        category: "Web",
        status: "Live",
        tags: ["TypeScript", "React", "EmulatorJS", "mGBA", "postMessage", "IndexedDB", "Cache Storage"],
        github: "https://github.com/bananatruck/portfolio",
        demo: "/#elsewhere",
        demoLabel: "find",
        image: "/project-previews/kesh-boy.webp",
        imageAlt: "KESH_BOY console menu with three skins to choose from",
        sections: [
            {
                title: "Why it exists",
                body: "I grew up without a console, playing Pokemon ROM hacks on an old Android phone. Emulators are how I got into computers at all, so the site that describes my work hides one. It is also the hardest engineering on this site, which is why it gets its own page.",
            },
            {
                title: "Two applications, one link cable",
                body: "The portfolio controls the experience and the frame only runs the game core. React owns the console, the downloads, accessibility and the touch controls. The frame owns EmulatorJS and its single-threaded mGBA core. Between them is a narrow postMessage bridge with eight commands: input, fast forward, volume, pause, reset, save state, load state and screenshot. Messages are accepted only from the expected origin and frame.",
            },
            {
                title: "Nothing loads until you find it",
                body: "The trigger is on the page, but the overlay is a dynamic import with server rendering off. Until the hold completes, no emulator frame, runtime or cartridge is downloaded. A small manifest lists the cartridges, a selected one streams with visible progress into Cache Storage, and it reaches the core through a temporary blob URL that is revoked when you close the console. A file you pick yourself never leaves the browser.",
            },
            {
                title: "The console is a working skin",
                body: "Every screen and button is stored as pixel coordinates from the skin's mapping space and converted to percentages, so the live hit areas sit exactly on the painted D-pad, A and B, shoulders, Start and Select at any size. Touch, mouse and keyboard all work, with true diagonals, a small D-pad dead zone and pointer capture so held buttons do not stick.",
            },
            {
                title: "Saves, playtime and small details",
                body: "Six save state slots per cartridge live in IndexedDB, and each cartridge gets a stable game ID so saves never collide. Playtime counts only while the game runs. State files can be exported and imported on another device. Fast forward, mute, reset and fullscreen are on the shell, the site music pauses while the console owns the screen, and Escape always gets you out.",
            },
        ],
    },
    {
        slug: "docweave",
        clip: "/project-previews/clips/docweave.mp4",
        complexity: 88,
        title: "DocWeave",
        tagline: "A policy-aware, distributed documentation crawler in Go with crash-safe PostgreSQL work leases.",
        description:
            "Policy-aware, distributed documentation crawler in Go with PostgreSQL SKIP LOCKED lease work queues for crash recovery, host rate limiting, and Grafana observability. It honors robots.txt, identifies itself and stays inside explicit host boundaries.",
        year: "2026",
        category: "Tool",
        status: "Prototype",
        tags: ["Go", "PostgreSQL", "Prometheus", "Grafana", "Docker", "SSE"],
        github: "https://github.com/bananatruck/docweave",
        demo: "https://bananatruck.github.io/docweave/",
        demoLabel: "visit",
        image: "/project-previews/docweave.webp",
        imageAlt: "The DocWeave site: distributed crawling with a conscience",
        embeddable: true,
        sections: [
            {
                title: "What it does",
                body: "Multiple stateless workers coordinate through a durable PostgreSQL frontier, enforce host-wide crawl delays, recover expired leases, suppress duplicate URLs and keep each distinct content version for change detection. It is a crawler, not a scraping-evasion toolkit.",
            },
            {
                title: "How it works",
                body: "PostgreSQL SKIP LOCKED leases give at-least-once delivery without an extra queue service. Workers share a host limits table, so adding replicas cannot multiply request rates. DNS and redirect validation guard against SSRF and DNS rebinding, and normalized URL hashes plus content hashes make ingestion idempotent.",
            },
            {
                title: "Observability",
                body: "Structured JSON logs, Prometheus metrics, a provisioned Grafana dashboard, readiness checks and live crawl progress over server-sent events. Docker Compose brings up the whole stack.",
            },
        ],
    },
    {
        slug: "nijello",
        image: "/project-previews/nijello.webp",
        imageAlt: "Nijello match viewer: six bots bidding for letter tiles",
        clip: "/project-previews/clips/nijello.mp4",
        complexity: 85,
        title: "Nijello",
        tagline: "An evolved bot that reached 1st on the Cal Hacks 13.0 ScrabbleBot ladder, trained on about 17 million simulated matches in one night.",
        description:
            "Nijello plays sealed-bid letter auctions: six bots bid coins for tiles and race to spell high-scoring words. Its 48 strategy weights were evolved over about 17 million simulated matches on one NVIDIA DGX Spark, against statistical profiles of every competitive bot on the live server. A new strategy reaches the live bot only after it beats the current one on replays of its own real matches.",
        year: "2026",
        category: "Hackathon",
        status: "Released",
        event: "Cal Hacks 13.0",
        eventUrl: "https://scrabblebot.spacetimedb.com/",
        team: "a team project",
        tags: ["Evolution strategies", "CMA-ES", "Simulation", "SpacetimeDB", "Game AI"],
        github: "https://github.com/bananatruck/scrabblebot-evo",
        sections: [
            {
                title: "A simulator checked against reality",
                body: "Most bots are tuned in a simulator and hoped to transfer. We replayed Nijello's real matches in ours and found it predicted 99% wins where reality said 31%. So we profiled every live bot's bidding with censored regression, since a losing bid is only known to be below the price paid, and calibrated until replays reproduced live prices, top bids and Nijello's own win rate. Only then did we train against it.",
            },
            {
                title: "Evolution at scale",
                body: "Training uses CMA-ES with common random numbers, a hall of fame of past champions, and peaks that must be confirmed on 3,000 fresh matches. An anagram-signature trie made a full match take 1 to 3 ms, which is what let 17 million training matches fit in one night.",
            },
            {
                title: "Look-ahead in the endgame",
                body: "The evolved policy decides in 0.2 ms and has most of a second to spare. In the last 12 auctions Nijello bids at once, then plays the rest of the match out hundreds of times against the actual opponents' profiles and replaces its bid when a candidate is clearly better. On replays of 67 real matches that raised the win rate from 63.4% to 69.8%.",
            },
            {
                title: "Results",
                body: "Nijello reached 1st on the live SpacetimeDB ScrabbleBot ladder during Cal Hacks 13.0. In the arena on October 24, 2026, among 57 bots with three or more matches, it played 99 matches and won 34% of them, where a random seat at a six-bot table wins 17%, with an average place of 2.58.",
            },
        ],
    },
    {
        slug: "kesh-os",
        complexity: 74,
        title: "KESH_OS",
        tagline: "This portfolio, rebuilt as a desktop that boots in the browser, with windows you can drag, resize and snap.",
        description:
            "KESH_OS is the desktop version of this site. Projects, the Elsewhere shelves, music, a terminal and a Game Boy Advance open as windows on a desktop with a top bar and a dock. It is plain HTML, CSS and JavaScript with no framework and no build step, and it also ships as a standalone template anyone can fill with their own work.",
        year: "2026",
        category: "Web",
        status: "Live",
        tags: ["JavaScript", "HTML", "CSS", "ES modules", "No build step"],
        github: "https://github.com/bananatruck/webos_portfolio",
        demo: "/os",
        demoLabel: "boot",
        image: "/project-previews/kesh-os.webp",
        clip: "/project-previews/clips/kesh-os.mp4",
        imageAlt: "The KESH_OS desktop: a top bar, a dock and desktop icons over an ink mountain wallpaper",
        sections: [
            {
                title: "The idea",
                body: "A portfolio is usually a page you scroll. I wanted one you could use: the same projects and the same interests, but as files, apps and windows. The K. mark in the corner of this site is the power switch. Press it and the page collapses like a CRT switching off, down to one dot, and the desktop boots from that dot.",
            },
            {
                title: "What is on the desktop",
                body: "PROJECT.EXE, a Files app with a case file per project, a terminal, the Elsewhere shelves, the KESH_BOY console, a music player, Scribble, a calculator, a system monitor, a camera, the resume, mail and settings. Research and the blog open as windows that frame the real pages of this site. Settings cover wallpapers, the dock, brightness, night mode and motion.",
            },
            {
                title: "How it is built",
                body: "Around 190 KB of hand-written JavaScript and CSS served as static files, loaded as ES modules. There is no framework, no bundler and nothing to install. The window manager handles dragging, resizing and snapping, the top bar and dock follow GNOME, and the window buttons follow macOS, all in the site's paper and ink. Every fact it shows comes from one data file.",
            },
            {
                title: "A template, not only a page",
                body: "The desktop is also published on its own as webos_portfolio. It ships with my content as a worked example and none of my media. You change three files: a config with the system name and login, a data file with your profile and projects, and the page title.",
            },
            {
                title: "Things I kept honest",
                body: "It respects reduced motion, the windows work with a keyboard, and the framed pages only load when the host site allows framing. If you set no website in the config, the page windows and the log out button hide instead of breaking.",
            },
        ],
    },
    {
        slug: "nervtop",
        clip: "/project-previews/clips/nervtop.mp4",
        complexity: 78,
        title: "nervtop",
        tagline: "A command-center system monitor for the Linux terminal, where three status cells vote on the machine's health.",
        description:
            "nervtop puts per-core CPU, memory, GPUs, temperatures and fans, storage, network, battery and processes on one terminal screen. Three independent status cells judge the machine and vote NOMINAL, CAUTION or CRITICAL. It is the terminal companion to NERV Fieldnotes.",
        year: "2026",
        category: "Tool",
        status: "Released",
        tags: ["Rust", "ratatui", "Linux", "TUI", "sysfs"],
        github: "https://github.com/bananatruck/nervtop",
        image: "/project-previews/nervtop.webp",
        imageAlt: "nervtop's overview screen with live data: the consensus strip, CPU, memory, GPU, thermal, storage, network, power and process panels",
        sections: [
            {
                title: "What it shows",
                body: "Three screens: an overview with every panel, a process table you can sort, filter and scroll, and a diagnostics screen with sensors, fans, GPU fields, the full battery record and the alert log. The layout adapts to the terminal. At 80x24 it keeps every panel and shows all cores as a one-line strip; larger terminals add history sparklines and more rows.",
            },
            {
                title: "The consensus strip",
                body: "COMPUTE-1 judges CPU usage and load, THERMAL-2 the hottest CPU, GPU and drive temperatures, and RESOURCE-3 memory, swap, filesystems and the battery. Each cell votes the worst level among its rules, the verdict is the worst vote, and the strip says whether the vote was unanimous or split. A CRITICAL verdict raises a warning-stripe banner naming the worst alert.",
            },
            {
                title: "How it is built",
                body: "Rust with ratatui, reading /proc and /sys directly; NVIDIA readings come from nvidia-smi and AMD readings straight from sysfs. It runs as a normal user and never asks for root. Render tests draw the real UI into ratatui's test backend at 80x24, 120x40 and 200x60, and the README screenshots are the real program with live data, redacted.",
            },
            {
                title: "Install",
                body: "A static Linux x86_64 binary from the GitHub releases, cargo install from the tagged source, or the PKGBUILD in the repo for Arch Linux.",
            },
        ],
    },
    {
        slug: "agent-passport",
        clip: "/project-previews/clips/agent-passport.mp4",
        complexity: 68,
        title: "Agent Passport",
        tagline: "Review a partner site's AI agents once, and every visitor's browser checks they are still that exact version.",
        description:
            "On the open agentic web, a site can run a partner site's agents in the visitor's browser, and the partner can change its instructions at any time after the site reviewed it. Agent Passport pins the version a publisher reviewed and checks the live partner against that pin in every visitor's browser before anything runs. It is a dependency-free TypeScript library, a web component and a CLI.",
        year: "2026",
        category: "Hackathon",
        status: "Live",
        event: "Open Agentic Web Challenge",
        eventUrl: "https://cognizant-agenticweb.devpost.com/",
        tags: ["TypeScript", "Web Components", "CLI", "SHA-256", "Agentic Web"],
        github: "https://github.com/bananatruck/agent-passport",
        demo: "https://bananatruck.github.io/agent-passport/",
        demoLabel: "demo",
        image: "/project-previews/agent-passport.webp",
        imageAlt: "The Tidewater Trip Desk demo with a Verified passport for the Harbor Ferry partner network",
        embeddable: true,
        sections: [
            {
                title: "The problem",
                body: "The reference runtime asks the visitor before it contacts a partner, but the prompt shows only the partner's address and the request, not what will run. The publisher reviews a partner once, when adding the link, and every later visitor runs whatever the partner publishes next under the first site's name.",
            },
            {
                title: "What it does",
                body: "It fetches the partner's agent manifest, network definition and links with strict rules, checks them against the spec, computes the prompt each agent will actually get, and compares the result with a pin the publisher committed. The visitor sees a passport with one of four stamps: Verified, Unreviewed, Changed or Refused. Changed and Refused partners do not load.",
            },
            {
                title: "How it works",
                body: "No redirects, HTTPS outside loopback, no credentials or referrer sent, byte limits enforced while streaming, strict UTF-8 JSON with no duplicate keys, and a check for hidden text. A verified partner is identical by SHA-256 to the pinned version. The same check runs in CI every day, so a publisher can learn that a partner changed before a visitor does.",
            },
            {
                title: "The demo",
                body: "Tidewater Trip Desk is itself an open agentic website. Its agent network links to three partner sites, and after one request they come back Verified, Changed and Refused. The Inspector shows why, including the hidden text it decoded.",
            },
        ],
    },
    {
        slug: "pii-router",
        clip: "/project-previews/clips/pii-router.mp4",
        complexity: 70,
        title: "PII Router",
        tagline: "Gemini Nano strips personal data on the device, the cloud model sees only placeholders, and the real values come back on the device.",
        description:
            "Use a strong cloud model on text full of personal data without handing over the personal data. Gemini Nano finds and removes names, emails, phone numbers, card numbers and more on the device, only the redacted text goes to Gemini in the cloud, and the real values are put back into the answer locally. Built with the Firebase AI Logic hybrid inference SDK.",
        year: "2026",
        category: "Hackathon",
        status: "Prototype",
        event: "#BuildHybridAI 2026 (Web / Chrome)",
        tags: ["TypeScript", "Firebase AI Logic", "Gemini Nano", "Chrome", "Privacy"],
        github: "https://github.com/bananatruck/pii-router",
        demo: "https://bananatruck.github.io/pii-router/",
        demoLabel: "simulation",
        image: "/project-previews/pii-router.webp",
        imageAlt: "PII Router in simulated mode: a support email with its personal values marked on the device side of the trust boundary",
        embeddable: true,
        sections: [
            {
                title: "The problem",
                body: "People paste customer emails, patient notes and HR cases into cloud chatbots because the cloud model writes better than anything local, and every paste hands a third party the details of people who never agreed to it. On-device models fix the privacy problem but not the quality problem.",
            },
            {
                title: "The idea",
                body: "Let privacy decide where inference runs. Gemini Nano is the gatekeeper: it finds the personal details and swaps them for placeholders such as [PERSON_1]. The cloud model does the heavy writing on the redacted text, and the device restores the real values. Light tasks such as a summary never leave the device at all, and the screen shows character for character what crossed to the cloud.",
            },
            {
                title: "How it works",
                body: "A deterministic pattern detector marks emails, phone numbers, Luhn-valid card numbers, IBANs and more with no model involved. Gemini Nano, run on-device only, finds names and addresses. The placeholder vault lives only in page memory, and an egress guard re-scans the exact payload before anything is sent.",
            },
            {
                title: "Status",
                body: "The hosted demo runs in a clearly labelled simulated mode, with a deterministic stand-in playing both models. The real hybrid path is in the repository and unit-tested, but has not yet been run against a live Firebase project or a downloaded Gemini Nano.",
            },
        ],
    },
    {
        slug: "cyno",
        clip: "/project-previews/clips/cyno.mp4",
        complexity: 56,
        title: "Cyno",
        tagline: "What can I see tonight? A ranked list of visible objects with the reasoning, a sky chart and a night timeline.",
        description:
            "Cyno is the start of an agentic astronomy assistant. Milestone 1 is built: give it a latitude, longitude and date and it returns a ranked list of the objects you can actually see, with the reasoning behind every rank, a sky chart and a night timeline. It runs entirely in the browser with no keys, no server and no model calls.",
        year: "2026",
        category: "Web",
        status: "Live",
        tags: ["TypeScript", "React", "Vite", "Tailwind CSS", "Astronomy"],
        github: "https://github.com/bananatruck/Cyno",
        demo: "https://bananatruck.github.io/Cyno/",
        demoLabel: "launch",
        image: "/project-previews/cyno.webp",
        imageAlt: "Cyno for Long Beach: a Go verdict, the sky chart and tonight's ranked targets",
        embeddable: true,
        sections: [
            {
                title: "The idea",
                body: "An astronomy assistant that is useful because it knows where and when you are: what is actually observable given the Moon, cloud cover and light pollution, not just what is above the horizon. The first milestone is deliberately narrow, because a ranked list with the reasoning shown can be tested without any model in the loop.",
            },
            {
                title: "What milestone 1 does",
                body: "Pick a place, a date, your sky (city to dark site) and what you observe with. The verdict line says Go, Marginal or No-Go with the dark window and the Moon. The sky chart shows the dome above you, the night timeline is painted in the sky's real colour from sunset to sunrise, and every object in the ranked list opens to show the six factors behind its score. There is also a Red-Light Mode.",
            },
            {
                title: "How it works",
                body: "The observability engine is pure TypeScript, runs offline and is tested against USNO and JPL data. The web app is React and Vite, deployed to GitHub Pages from main. The exact ranking formula is written down in the spec.",
            },
            {
                title: "What is next",
                body: "The conversational assistant and notifications for eclipses, meteor showers, oppositions and ISS passes are designed but not built yet.",
            },
        ],
    },
    {
        slug: "flake-court",
        complexity: 66,
        title: "Flake Court",
        tagline: "Puts a flaky test on trial: reruns it under controlled changes and convicts the factor that makes it fail, with the evidence.",
        description:
            "Flake Court reruns one test under controlled changes, one factor at a time and then all together, and convicts the factor that makes it fail, with the run counts and an exact significance test as evidence. It works with a test in any language, needs no root, no containers and no network, and has one dependency.",
        year: "2026",
        category: "Hackathon",
        status: "Prototype",
        event: "Silicon Valley Buildathon",
        tags: ["Rust", "Linux", "Statistics", "Namespaces", "CLI"],
        github: "https://github.com/bananatruck/flake-court",
        sections: [
            {
                title: "What it varies",
                body: "The seed, the test order, the time zone, the locale, a faked clock, CPU load, parallel copies, a shared temporary directory and the network, which it cuts off with an unprivileged network namespace. A factor the machine cannot provide is reported as not tried, never as innocent.",
            },
            {
                title: "How it decides",
                body: "Every arm runs the same number of times, interleaved run by run, so a change in machine load hits every arm alike. Each factor is compared with the baseline by a two-sided Fisher exact test with a Bonferroni correction. When the runs cannot settle it, the verdict says not enough runs to tell and estimates how many would.",
            },
            {
                title: "Clean runs",
                body: "Each run gets its own process group, and Flake Court is the child subreaper, so a test cannot leave a server running into the next run. Under each guilty factor it prints the first failing run as one shell command, ready to copy.",
            },
            {
                title: "Testing it",
                body: "Eight sample tests in Python, shell and Rust are each flaky for one known reason, and the test suite puts every one on trial and checks that the right factor is convicted. It runs on Linux only.",
            },
        ],
    },
    {
        slug: "claim-graph",
        clip: "/project-previews/clips/claim-graph.mp4",
        image: "/project-previews/claim-graph.webp",
        imageAlt: "Terminal output of claim-graph audit listing unsupported claims",
        complexity: 62,
        title: "Claim Graph",
        tagline: "Finds the claims in a research agent's draft that rest on nothing, a superseded experiment, or a number the run never produced.",
        description:
            "AI research agents now run experiments and write the first draft of the paper, and some of that prose is not backed by anything they ran or read. Claim Graph reads the draft and the agent's run log into one graph and checks every claim against it: citations the bibliography never lists, runs that crashed, pilots a later experiment replaced, and numbers that do not match the run.",
        year: "2026",
        category: "Tool",
        status: "Prototype",
        tags: ["Rust", "Relate", "Cypher", "Graph database", "CLI"],
        github: "https://github.com/bananatruck/claim-graph",
        sections: [
            {
                title: "The problem",
                body: "A draft can cite an experiment that never ran, a run that crashed, a citation missing from the bibliography, or an abstract that says 74.2% when the run produced 73.9%. The person who signs the paper has to catch these before a reviewer does.",
            },
            {
                title: "What it checks",
                body: "Claims link to sources, runs, experiments and numbers. A citation counts only if the bibliography lists it, a claim is supported only through a completed run, superseded experiments are followed to any depth, and every number in the text is walked back to the metric that produced it, or shown to have no source.",
            },
            {
                title: "How it works",
                body: "The draft (Markdown) and run log (JSON Lines) go into a single-file Relate graph store in one transaction, with Relate embedded as a Rust crate. Every answer is a Cypher query on the store, opened read-only. Which sentences count as claims is decided by one deterministic, replaceable function.",
            },
        ],
    },
    {
        slug: "triage-desk",
        complexity: 64,
        title: "Triage Desk",
        tagline: "An issue triage agent for maintainers where every claim links to its evidence and a checker throws out the ones that do not hold.",
        description:
            "Given a new issue and a snapshot of the repository, a small pipeline of agent steps classifies it, searches the code and earlier issues with tools, judges likely duplicates, and drafts labels and a first reply. Every claim links to the file lines or the issue it rests on, and a deterministic checker removes any claim whose evidence does not contain what it says.",
        year: "2026",
        category: "Hackathon",
        status: "Prototype",
        event: "Zyrelyx Global AI Hackathon",
        tags: ["TypeScript", "Agents", "BM25", "Vite", "Vitest"],
        github: "https://github.com/bananatruck/triage-desk",
        demo: "https://bananatruck.github.io/triage-desk/",
        demoLabel: "demo",
        image: "/project-previews/triage-desk.webp",
        imageAlt: "The Triage Desk landing page running the scripted sample of issue 41, with the run trace beside the triage note",
        embeddable: true,
        sections: [
            {
                title: "The pipeline",
                body: "Classify the issue, investigate with four tools (search_code, read_file, search_issues, get_issue), judge up to three duplicate candidates picked by BM25, then draft labels from the repository's own label set and a first reply. Every model reply is validated against a typed schema, and an invalid one goes back with the exact errors.",
            },
            {
                title: "The checker",
                body: "A claim passes only if its quote of at least 8 characters appears at the cited lines, the range is at most 40 lines, and every code name, number, path and issue number it mentions appears in what it cites. A rejected claim goes back to the model once. The draft reply is held to the same rule, or the note says Do not post as is.",
            },
            {
                title: "Built to fail safely",
                body: "Retries wait out HTTP 429 using Retry-After, a rate gate spaces requests at 30 a minute, and each run has a budget of 30 model calls and a 60 second timeout per request. Issue text and tool results are fenced as data. Everything except the model's text is TypeScript with no runtime dependencies.",
            },
            {
                title: "Limits",
                body: "The checker proves where a claim comes from, not that its reasoning is right, so the note says checked, not true. No live model run is shown: the sample replays replies written by hand, and its repository is synthetic.",
            },
        ],
    },
    {
        slug: "clanker-tracker",
        clip: "/project-previews/clips/clanker-tracker.mp4",
        complexity: 52,
        title: "clanker.tracker",
        tagline: "A local-first Chrome extension for job applications, wrapped in an idle RPG about being the villain.",
        description:
            "A local-first, open-source Chrome extension for people applying to a lot of jobs: parse your resume, scan it against the posting, fill the application, write a cover letter grounded in your evidence and log what you sent. It is wrapped in Clankerdom Deliverance, an idle RPG about being the villain.",
        year: "2026",
        category: "App",
        status: "In progress",
        tags: ["TypeScript", "React", "WXT", "Chrome Extension", "IndexedDB"],
        github: "https://github.com/bananatruck/clanker.tracker",
        demo: "https://bananatruck.github.io/clanker.tracker/",
        demoLabel: "visit",
        image: "/project-previews/clanker.webp",
        imageAlt: "The clanker.tracker site with the Clankerdom Deliverance pixel art",
        embeddable: true,
        sections: [
            {
                title: "What it does",
                body: "Seven tabs in a Chrome side panel: parse a PDF resume locally, scan it requirement by requirement against the job, fill any application form, write a cover letter, track what you sent and what it cost, and the Crusade, the game that makes you open it again tomorrow. Nothing is ever sent without your confirmation.",
            },
            {
                title: "How it stays cheap",
                body: "Form fields resolve through a five-tier chain, cheapest first: site selectors and autocomplete attributes, a memory of your accepted answers, a label matcher, fuzzy matching for typos, and only then one batched model call for whatever is left. You bring your own key, and it falls back to deterministic filling when the daily budget runs out.",
            },
            {
                title: "Privacy",
                body: "Your resume, answers, letters and history live in IndexedDB on your machine. There is no backend, no account and no telemetry, and the only network destination is the model provider whose key you supplied.",
            },
        ],
    },
    {
        slug: "open-door",
        complexity: 63,
        title: "Open Door",
        tagline: "A kit that gives a food pantry or free clinic an agent-readable website, and a help desk that answers only from what they published.",
        description:
            "People who need free food, a clinic or a shower search on a phone, and a general chatbot may invent the hours. Open Door turns an organization's hours into a complete agentic website from one form, and links many of them into a neighborhood help desk whose agent answers from what each organization published. It is built on the Minimum Viable Specification for a Worldwide Agentic Web (MVP Profile 0.2).",
        year: "2026",
        category: "Hackathon",
        status: "Prototype",
        event: "Open Agentic Web Challenge",
        eventUrl: "https://cognizant-agenticweb.devpost.com/",
        tags: ["JavaScript", "Node.js", "Agentic Web", "Playwright", "axe-core"],
        github: "https://github.com/bananatruck/open-door",
        demo: "https://bananatruck.github.io/open-door/",
        demoLabel: "demo",
        image: "/project-previews/open-door.webp",
        imageAlt: "The Open Door landing page above the help desk running its sample search for groceries on Saturday without ID",
        embeddable: true,
        sections: [
            {
                title: "The problem",
                body: "The organizations that help people keep their hours on paper or a social media post, with no budget for a website, a chatbot or a model bill. A chatbot asked where to get groceries on Saturday has no current facts, and an invented answer sends someone to a locked door.",
            },
            {
                title: "The kit",
                body: "A volunteer fills in one form with services, opening hours, languages, whether ID is needed, cost and who can come, and downloads a ZIP that is a complete agentic website. Every problem is listed with a link to its field before the download is allowed, and it all runs in the browser with no account.",
            },
            {
                title: "The help desk",
                body: "Its agent has two website actions: one runs plain code over each organization's services.json and puts the matching services on the page as cards, the other highlights one card. Hours reach the page through deterministic code, not a model, so the cards stay right even when a chat reply is not. The page is in English and Spanish.",
            },
            {
                title: "Testing it",
                body: "107 unit and integration tests and 151 browser checks in Chromium, with axe on every page. The vendored runtime is pinned file by file with SHA-256. The three sample organizations are fictional, and no real organization uses it yet.",
            },
        ],
    },
    {
        slug: "show-me-where",
        clip: "/project-previews/clips/show-me-where.mp4",
        complexity: 58,
        title: "Show Me Where",
        tagline: "Checks each cited claim against its source and shows the exact source sentence behind every grade.",
        description:
            "Paste a paragraph that cites sources, and Show Me Where checks each cited claim against the cited source, showing the exact source sentence behind every grade. If the model's quote is not a whole sentence found word for word in the source, the grade is thrown away as \"cannot tell\".",
        year: "2026",
        category: "Hackathon",
        status: "Prototype",
        event: "SLAY HACKS 2026",
        tags: ["React", "TypeScript", "Vite", "OpenRouter", "Europe PMC", "OpenAlex"],
        github: "https://github.com/bananatruck/show-me-where",
        demo: "https://bananatruck.github.io/show-me-where/",
        demoLabel: "sample",
        image: "/project-previews/show-me-where.webp",
        imageAlt: "The Show Me Where landing page: know your sources say what you wrote",
        embeddable: true,
        sections: [
            {
                title: "What it does",
                body: "It splits the text from its reference list, reads numbered or APA author-year citations, and turns every cited sentence into a claim. Each claim is graded against every source it cites, and each grade comes with the one sentence from the source that backs it, highlighted where it sits.",
            },
            {
                title: "How it works",
                body: "For references with a DOI it reads open-access full text from Europe PMC, or the abstract from OpenAlex; other sources are pasted in. A free OpenRouter model must answer with a grade, one whole sentence copied from the source and a reason. The app keeps the grade only if that quote really is a whole sentence found in the source text.",
            },
            {
                title: "Status",
                body: "The sample run works end to end with no key and is labelled as a synthetic, hand-written example. Live mode is built, but the live model call has not yet run with a real key, so nothing in the project claims a real model result.",
            },
        ],
    },
    {
        slug: "datasheet-desk",
        complexity: 61,
        title: "Datasheet Desk",
        tagline: "Drop a CSV into the browser and small models trained on it find the column that gives the answer away.",
        description:
            "Check a CSV before you train on it: label leakage, train and test contamination, and the basics that break models quietly. Small logistic and linear regressions, written from scratch in TypeScript, are trained in the page's web worker as measuring instruments. Every finding states its method and measured value, and the page writes a datasheet you can save as Markdown.",
        year: "2026",
        category: "Hackathon",
        status: "Prototype",
        event: "AI OpenBuild",
        tags: ["TypeScript", "Machine Learning", "Web Workers", "Vite", "Vitest"],
        github: "https://github.com/bananatruck/datasheet-desk",
        demo: "https://bananatruck.github.io/datasheet-desk/",
        demoLabel: "demo",
        image: "/project-previews/datasheet-desk.webp",
        imageAlt: "The Datasheet Desk landing page with the app showing 4 problems, 9 warnings and 2 notes on the leaky sample",
        embeddable: true,
        sections: [
            {
                title: "Where the models are",
                body: "For each column, a logistic regression tries to predict the target from that column alone, scored by out-of-fold AUC from 5-fold stratified cross-validation. When the file has its own split column, another one tries to tell test rows from training rows. No language model is used anywhere.",
            },
            {
                title: "What it checks",
                body: "Label leakage, a column that rewords the target, identifier-like columns, exact and near duplicates, conflicting labels, test rows copied from training rows, missing values, mixed types and date drift. Every threshold is printed in the datasheet.",
            },
            {
                title: "The samples",
                body: "The leaky sample shows 4 problems and 9 warnings, among them a column filled in only after a customer churns, with held-out accuracy 0.998 on its own. On the shifted split sample, adversarial validation tells test rows apart with an out-of-fold AUC of 1.00 and names the columns behind it.",
            },
            {
                title: "Limits",
                body: "Leakage is measured one column at a time, so leakage that needs two columns together is not found. The models see at most 5,000 rows, and the file never leaves the tab.",
            },
        ],
    },
    {
        slug: "agent-receipts",
        clip: "/project-previews/clips/agent-receipts.mp4",
        image: "/project-previews/agent-receipts.webp",
        imageAlt: "Terminal output of agent-receipts checking two statements against a repository",
        complexity: 60,
        title: "agent-receipts",
        tagline: "Checks a coding agent's report against local Git evidence and command logs: confirmed, contradicted or not checkable.",
        description:
            "Coding agents finish with a report of what they did. agent-receipts checks each statement in that report against local Git evidence and supplied command logs, and marks it confirmed, contradicted or not checkable, with the evidence shown. It runs offline and never executes report text.",
        year: "2026",
        category: "Tool",
        status: "Prototype",
        tags: ["Rust", "Git", "CLI", "cargo test", "pytest", "Vitest"],
        github: "https://github.com/bananatruck/agent-receipts",
        sections: [
            {
                title: "What it checks",
                body: "One statement per line: a commit exists, a file exists, the tree is clean, tests ran with N passed, a commit was or was not pushed, only these files were touched, a file was not modified, files were added, deleted or renamed. Anything it cannot check, including headings and unsupported wording, stays visible as not checkable instead of silently passing.",
            },
            {
                title: "Where the evidence comes from",
                body: "A base commit for the diff, a local remote-tracking ref for pushed state, and captured command logs for test counts from cargo test, pytest, Vitest and Jest. The evidence is a local snapshot: it makes no network request and says so rather than claiming the server's present state.",
            },
            {
                title: "Why it is strict",
                body: "A crashed test binary contradicts even a matching assertion count, rename detection is not left to repository settings, and paths are literal. The point is that a report claiming success cannot pass on wording alone.",
            },
        ],
    },
    {
        slug: "slide-check",
        complexity: 59,
        title: "Slide Check",
        tagline: "Finds the slides in a lecture deck that students cannot read, and writes a version a screen reader can, all in the browser.",
        description:
            "Slide Check takes a slide deck saved as PDF and lists, slide by slide, the reading barriers it puts up: text too small to read when projected, low contrast, pictures with no text alternative, a reading order that scrambles for a screen reader, and slides whose words exist only as a picture. It also builds a plain text version of the deck. The PDF never leaves the browser tab.",
        year: "2026",
        category: "Tool",
        status: "Prototype",
        tags: ["TypeScript", "pdf.js", "Accessibility", "WCAG", "Service Worker"],
        github: "https://github.com/bananatruck/slide-check",
        demo: "https://bananatruck.github.io/slide-check/",
        demoLabel: "demo",
        image: "/project-previews/slide-check.webp",
        imageAlt: "The Slide Check landing page with the app showing slide 1 of the sample deck and its 2.07:1 contrast finding",
        embeddable: true,
        sections: [
            {
                title: "What it measures",
                body: "Text size from the PDF's text layer, scaled to a standard slide and checked against 18 pt by default. Contrast from the slide rendered in the browser, against WCAG 2's 4.5:1, or 3:1 for large text. Images against their alt text tags, and reading order against where each line sits.",
            },
            {
                title: "Every finding shows its value",
                body: "Each finding marks the slide with a numbered box and the measured value, then says how to fix it: the size or ratio to reach, which way to change the colours, or where alt text and reading order are set. Contrast is an estimate and is labelled as one.",
            },
            {
                title: "Offline",
                body: "There is no server, no upload and no account. A service worker saves the app and both sample decks, so after the first visit they work with no network at all.",
            },
            {
                title: "Status",
                body: "130 tests and 32 browser checks pass. It has not yet been tried on real lecture decks exported from PowerPoint, Keynote or Google Slides, or with a real screen reader.",
            },
        ],
    },
    {
        slug: "devflow-agent",
        clip: "/project-previews/clips/devflow-agent.mp4",
        image: "/project-previews/devflow-agent.webp",
        imageAlt: "DevFlow landing page: Turn a feature request into PR-ready code",
        complexity: 54,
        title: "DevFlow Agent",
        tagline: "Paste a feature request and a five-step LangGraph run returns a branch, a patch and a test summary you can review.",
        description:
            "A LangGraph developer-workflow agent that turns a feature request into a branch, a patch and a test summary. The graph runs plan, checklist, execute, validate and summary, with a retry path when validation fails. A FastAPI app wraps it and a Next.js dashboard sits over the same loop.",
        year: "2026",
        category: "Tool",
        status: "In progress",
        tags: ["Python", "LangGraph", "FastAPI", "Next.js", "DeepSeek", "Docker"],
        github: "https://github.com/bananatruck/DevFlow",
        sections: [
            {
                title: "What is implemented",
                body: "The five-node LangGraph workflow with a retry and repair loop, tools for Git operations, repository inspection (Python's standard ast module) and a sandbox, LLM adapters for DeepSeek and Kimi, FastAPI routes and a Next.js dashboard shell.",
            },
            {
                title: "Honest scope",
                body: "The README describes the code that is in the tree, not the product planned around it. Earlier claims of tree-sitter, RAG, Redis and auth were removed because none of them are used by the workflow.",
            },
            {
                title: "Status",
                body: "Auth and RAG wait until the loop is demoable. CI runs the same pytest command as local development.",
            },
        ],
    },
    {
        slug: "error-bars",
        complexity: 53,
        title: "Error Bars",
        tagline: "Uncertainty propagation for first-year physics labs, with every term written out and a simulation that says when the shortcut fails.",
        description:
            "Type a formula and your measurements with their uncertainties. Error Bars writes out every partial-derivative term, adds them in quadrature, rounds the result properly and runs a seeded Monte Carlo simulation of the same calculation in the browser. A stated rule says when the two answers disagree.",
        year: "2026",
        category: "Hackathon",
        status: "Live",
        event: "STEM For Tomorrow",
        eventUrl: "https://stem-for-tomorrow.devpost.com/",
        tags: ["TypeScript", "React", "Automatic Differentiation", "Monte Carlo", "Vitest"],
        github: "https://github.com/bananatruck/error-bars",
        demo: "https://bananatruck.github.io/error-bars/",
        demoLabel: "demo",
        image: "/project-previews/error-bars.webp",
        imageAlt: "The Error Bars landing page with the live calculator on the 20 swing pendulum, where both methods give 9.81 plus or minus 0.05",
        embeddable: true,
        sections: [
            {
                title: "How it works",
                body: "A recursive-descent parser reads the formula as a student types it. Forward-mode automatic differentiation with dual numbers gives each partial derivative, and a symbolic derivative is shown only when it evaluates to the same value. The simulation draws 100,000 times by default from a seeded generator.",
            },
            {
                title: "When the two disagree",
                body: "Five checks make one stated rule: the simulated spread differs by more than 10%, the simulated mean moves more than 0.25 of an uncertainty, the results are lopsided, the two halves of the draws differ, or a draw gives no number.",
            },
            {
                title: "Checked against real handouts",
                body: "The tests reproduce published worked examples from Bucknell, UBC Okanagan and the University of Rochester. The Bucknell pendulum comes out at g = 9.77 ± 0.22 m/s², as the handout prints it. There is no server and no AI model.",
            },
        ],
    },
    {
        slug: "hubris",
        clip: "/project-previews/clips/hubris.mp4",
        complexity: 48,
        title: "Hubris",
        tagline: "A local-first Chrome extension that scores what you did this week against what you meant to do.",
        description:
            "Hubris is a local-first tracker for activities, habits and goals. It compares what you meant to do this week with what you did, and turns it into one score across Career, Health and Hobbies. The Chrome extension is working and tested; a mobile app is an Expo prototype.",
        year: "2026",
        category: "App",
        status: "In progress",
        tags: ["TypeScript", "React", "Chrome Extension", "IndexedDB", "Expo", "Turborepo"],
        github: "https://github.com/bananatruck/Hubris",
        demo: "https://bananatruck.github.io/Hubris/",
        demoLabel: "visit",
        image: "/project-previews/hubris.webp",
        imageAlt: "The Hubris site: track everything that matters",
        embeddable: true,
        sections: [
            {
                title: "How the score works",
                body: "Each activity has a weekly goal and an importance. An activity scores the share of its goal done this week, capped at 100, categories weigh activities by importance, and the overall score is 36% Career, 36% Health and 28% Hobbies. The weights live in one file as named constants, with hand-checked worked examples in the tests.",
            },
            {
                title: "The extension",
                body: "Today view with the score and one-tap logging, suggestions for what is worth doing next, an 8-week trend chart and a 12-week activity heatmap, full history, and a toolbar badge with this week's score. It also runs in Chrome's side panel.",
            },
            {
                title: "Your data",
                body: "Everything is stored in IndexedDB in your browser profile. The extension makes no network requests, has no analytics, and asks only for the side panel and alarms permissions.",
            },
        ],
    },
    {
        slug: "make-the-transfer",
        complexity: 50,
        title: "Make the Transfer",
        tagline: "A bus-to-train planner that picks the latest bus that still makes the train with the margin you choose.",
        description:
            "For people who keep missing the train by two minutes. It loads a timetable for one bus route and one rail line, shows for each bus the train it meets and the spare minutes on the platform, and picks the latest bus that still leaves your safety margin. It reads real GTFS feeds in the browser and exports the trip as an .ics file.",
        year: "2026",
        category: "Hackathon",
        status: "Live",
        event: "Peninsula Innovation Hackathon",
        eventUrl: "https://peninsula-innovation-hackathon.devpost.com/",
        tags: ["TypeScript", "GTFS", "iCalendar", "Vitest"],
        github: "https://github.com/bananatruck/make-the-transfer",
        demo: "https://bananatruck.github.io/make-the-transfer/",
        demoLabel: "demo",
        image: "/project-previews/make-the-transfer.webp",
        imageAlt: "The Make the Transfer landing page with the live planner recommending the 7:07 am bus instead of the 7:22 am",
        embeddable: true,
        sections: [
            {
                title: "How it plans",
                body: "For each bus, the time on the platform is its arrival plus your walk, the train it meets is the first one leaving after that, and the spare minutes are the difference. It recommends the latest bus whose spare minutes cover your margin, and names the bus that only looks fine.",
            },
            {
                title: "Real timetables",
                body: "It unpacks a GTFS zip in the browser and can merge a bus agency's feed with a train agency's. With the SamTrans and Caltrain feeds, for route 296 to the 8:03 am train, it said to take the 6:45 am bus, not the 7:00 am, which reaches the platform 1 minute before the train.",
            },
            {
                title: "Times that cross midnight",
                body: "Timetables write a train 25 minutes after midnight as 24:25, counted from the evening's service. Every time becomes a real moment before anything is compared, so late trains and clock-change days come out right.",
            },
            {
                title: "What it leaves out",
                body: "Headway-based trips, transfer rules and flexible services are left out with a note, and a feed with more than one timezone is refused. It reads scheduled times, not live ones.",
            },
        ],
    },
    {
        slug: "employmentmaxxing",
        image: "/project-previews/employmentmaxxing.webp",
        imageAlt: "Employmentmaxxing landing page with a sample job feed",
        complexity: 44,
        title: "Employmentmaxxing",
        tagline: "A self-hosted job tracker that pulls early-career listings from company career sources and drops dead links.",
        description:
            "A self-hosted job tracker for early-career roles. It collects listings straight from company career sources such as the Greenhouse and Lever APIs, checks every apply link and deactivates expired postings, scores each role against your resume with a 7-factor match score, and tracks applications on a Kanban board.",
        year: "2026",
        category: "Tool",
        status: "Prototype",
        tags: ["Python", "FastAPI", "SQLite", "APScheduler", "Gemini"],
        github: "https://github.com/bananatruck/employmentmaxxing",
        sections: [
            {
                title: "What it does",
                body: "Scheduled scrapers pull internships, co-ops and new grad roles from official company career APIs and other sources, deduplicate them across sources, keep US and US-remote listings and drop senior roles. An async link checker marks expired postings inactive.",
            },
            {
                title: "Matching and tracking",
                body: "A deterministic 7-factor resume match engine, alongside the Gemini Flash API, rates each role against your background. Applications move across a six-stage Kanban board from Interested to Offer.",
            },
            {
                title: "How it is built",
                body: "FastAPI on Python with SQLite in WAL mode and APScheduler for background jobs; the frontend is plain HTML, CSS and JavaScript modules with Chart.js.",
            },
        ],
    },
    {
        slug: "quick-bits",
        complexity: 42,
        title: "Quick Bits",
        tagline: "A mobile app that trains attention with four short mini-games and keeps distracting apps locked until you do.",
        description:
            "Quick Bits is a mobile app for iOS and Android that trains attention with four short mini-games: Speed Read, Memory Games, Bomb Squad and River Run. Distracting apps stay locked until the player trains, and training earns minutes that unlock them for a while.",
        year: "2026",
        category: "App",
        status: "In progress",
        team: "with Team Megamind, CECS 491A senior project",
        tags: ["iOS", "Android", "Mobile", "Games"],
        sections: [
            {
                title: "The idea",
                body: "Instead of only blocking distracting apps, Quick Bits makes the unlock something you earn: a few minutes of focused training buys a few minutes of the app.",
            },
            {
                title: "The games",
                body: "Speed Read, Memory Games, Bomb Squad and River Run, each short enough to play before opening the app you wanted.",
            },
            {
                title: "Status",
                body: "A team senior project in progress for CECS 491A at CSULB. The repository is private, so there are no public links yet.",
            },
        ],
    },
    {
        slug: "leak-clock",
        complexity: 40,
        title: "Leak Clock",
        tagline: "Read your water meter twice with no water running and see the leak in gallons a year, with every step of the sum on screen.",
        description:
            "A renter's water bill jumps and nothing at home has changed. Leak Clock turns two meter readings into a leak rate and a yearly cost, line by line, refuses to report a leak the meter could not see, and orders what to check next by published typical leak sizes. Every reference figure is quoted from the EPA, the USGS or WSSC Water with its link and date.",
        year: "2026",
        category: "Hackathon",
        status: "Live",
        event: "Green Shift Hacks",
        eventUrl: "https://green-shift-hacks.devpost.com/",
        tags: ["TypeScript", "React", "Motion", "Vitest"],
        github: "https://github.com/bananatruck/leak-clock",
        demo: "https://bananatruck.github.io/leak-clock/",
        demoLabel: "demo",
        image: "/project-previews/leak-clock.webp",
        imageAlt: "The Leak Clock landing page with the sample readings worked out to about 4,800 gallons a year",
        embeddable: true,
        sections: [
            {
                title: "The worked sum",
                body: "The app subtracts the readings, converts to gallons and scales to a day and a year, line by line. For the sample, 1.1 gallons in 2 hours is 13.2 gallons a day and 4,818 gallons a year, with the yearly cost at the rate you enter.",
            },
            {
                title: "The resolution rule",
                body: "Each reading can be off by one step of the dial, so a leak is reported only when the meter moved more than one step. Otherwise it says the leak is too small for this meter to show, and how much smaller a leak an 8-hour wait would show.",
            },
            {
                title: "Before and after",
                body: "The checks run in the order of published typical leak sizes, toilet first. A second test after the repair shows how much less the meter counts, and one button copies the worked sum to send to a landlord.",
            },
            {
                title: "Testing it",
                body: "87 Vitest tests in 6 files and 63 browser checks at two widths and with reduced motion.",
            },
        ],
    },
    {
        slug: "csulb-tracker",
        clip: "/project-previews/clips/csulb-tracker.mp4",
        complexity: 36,
        title: "CSULB Tracker",
        tagline: "Check CSULB CS degree requirements, see what blocks each course and plan the last semesters.",
        description:
            "A static site that helps a CSULB Computer Science B.S. student check degree requirements, see what blocks each course, and plan the last semesters. It follows the 2026-27 catalog and covers the flowchart, electives, General Education (two patterns) and the graduation checklist. It is an unofficial helper, so the catalog and your ARR always win.",
        year: "2026",
        category: "Web",
        status: "Live",
        tags: ["JavaScript", "HTML", "CSS", "Static site"],
        github: "https://github.com/bananatruck/CSULB-tracker",
        demo: "https://bananatruck.github.io/CSULB-tracker/",
        demoLabel: "tracker",
        image: "/project-previews/csulb-tracker.webp",
        imageAlt: "The CSULB Tracker prerequisite flowchart, from math and science through the upper core",
        embeddable: true,
        sections: [
            {
                title: "What it covers",
                body: "A prerequisite flowchart that shows which courses are open, in progress, completed or locked, electives by track (Software, Cyber, ML / AI), both General Education patterns, a semester planner, professors and the graduation checklist.",
            },
            {
                title: "Where the data comes from",
                body: "Degree rules and prerequisites come from the CSULB 2026-27 catalog and each course's catalog page, GE from the CSULB GE pages and approved-course lists, graduation rules from the catalog, professors from the CECS faculty pages, and ratings from dated RateMyProfessors snapshots, each with a link.",
            },
            {
                title: "How it is built",
                body: "No build step: plain HTML, CSS and JavaScript served as a static site, with tests run by Node's built-in test runner.",
            },
        ],
    },
    {
        slug: "nerv-fieldnotes",
        complexity: 38,
        title: "NERV Fieldnotes",
        tagline: "Native Rust and GTK4 sticky notes for Arch Linux, with a notes board and a way to hand a note to your agents.",
        description:
            "Launching NERV Fieldnotes opens your most recently edited sticky note in a small desktop window, and three dots open the full notes board with search, pins, archive and trash. Notes live in SQLite on the device, and any note can be forwarded to a local agent inbox that agents read through a command line tool that returns JSON.",
        year: "2026",
        category: "App",
        status: "Prototype",
        tags: ["Rust", "GTK4", "SQLite", "Arch Linux"],
        github: "https://github.com/bananatruck/nerv-fieldnotes",
        image: "/project-previews/nerv-fieldnotes.webp",
        imageAlt: "The NERV Fieldnotes board with two sticky notes, search, and the all notes, pinned, archive, trash and agent inbox list",
        sections: [
            {
                title: "Stickies",
                body: "Each sticky is its own resizable native window that saves as you type and remembers its size. Note options add tags, paper colour, pinning and a checklist mode, and the board stays hidden until you ask for it.",
            },
            {
                title: "Forward to agent",
                body: "A note becomes a handoff that can be copied, saved as Markdown or sent to the local inbox, which agents read through the included command line tool. The app never runs note text or starts an agent by itself.",
            },
            {
                title: "Data",
                body: "Notes, drafts and the inbox live in one SQLite file outside Git and survive uninstalling the app. Backups export and import as JSON, including backups from the earlier browser version.",
            },
        ],
    },
    {
        slug: "bin-it-right",
        clip: "/project-previews/clips/bin-it-right.mp4",
        complexity: 34,
        title: "Bin It Right",
        tagline: "Which Long Beach cart does it go in? The City's own rule, quoted word for word, with its source.",
        description:
            "Bin It Right answers with the City of Long Beach's own published rule, quoted word for word, with a link to the City page it came from and the date that page was saved. When none of its City rules match an item, it says so and gives the City's email and phone number instead of guessing.",
        year: "2026",
        category: "Hackathon",
        status: "Live",
        event: "Arbiter Hacks V1, Rethinking Waste track",
        eventUrl: "https://arbiter-hacks-v1.devpost.com/",
        tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Offline-first"],
        github: "https://github.com/bananatruck/bin-it-right",
        demo: "https://bananatruck.github.io/bin-it-right/",
        demoLabel: "launch",
        image: "/project-previews/bin-it-right.webp",
        imageAlt: "The Bin It Right landing page: know which Long Beach cart it goes in, and why",
        embeddable: true,
        sections: [
            {
                title: "The problem",
                body: "Long Beach homes have blue, green and trash carts, and the City's rules for them are spread across bilingual PDF flyers and more than a dozen web pages. Generic recycling tools answer from general knowledge, which can contradict local rules: Long Beach sends products labeled compostable to the trash, not the green cart.",
            },
            {
                title: "What it does",
                body: "It answers for 63 items and categories, each one an official City rule, with the destination as a large panel and the City's wording inside it. It asks \"Did you mean\" for ambiguous words instead of guessing, shows the City's own Spanish wording where it exists, and lets you browse every rule and every saved source page.",
            },
            {
                title: "How it is built",
                body: "React, TypeScript, Vite and Tailwind CSS, deployed to GitHub Pages. A service worker keeps it working offline after the first visit, and there are no accounts, no tracking and no AI model at runtime.",
            },
        ],
    },
    {
        slug: "almanack",
        complexity: 30,
        title: "Almanack",
        tagline: "One catalogue to log, rate, review and list film, television, anime, manga and books, with a social feed.",
        description:
            "A social logging app for everything you watch and read. Film, television, anime, manga and books live in one catalogue, and each entry can be logged, rated, reviewed, collected into lists and followed by other people.",
        year: "2026",
        category: "Web",
        status: "In progress",
        tags: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "better-auth", "Tailwind CSS"],
        github: "https://github.com/bananatruck/almanack",
        demo: "https://bananatruck.github.io/almanack/",
        demoLabel: "landing",
        image: "/project-previews/almanack.webp",
        imageAlt: "The Almanack landing page: everything you love, one living record",
        embeddable: true,
        sections: [
            {
                title: "One search, three catalogues",
                body: "Media metadata comes from TMDB (film and television), AniList (anime and manga) and Open Library (books), all behind one provider interface. Adding another source means writing one provider and touching nothing else.",
            },
            {
                title: "How it is built",
                body: "Next.js App Router with route groups for the signed-in and public shells, better-auth sessions with optional Google sign-in, Drizzle ORM on Postgres, and Zod validation. Reviews carry a visibility setting and profiles can be private.",
            },
            {
                title: "Status",
                body: "In development. The landing page is deployed; the app itself runs locally against your own Postgres database.",
            },
        ],
    },
    {
        slug: "jm-global-logistics",
        clip: "/project-previews/clips/jm-global-logistics.mp4",
        complexity: 26,
        title: "JM Global Logistics",
        tagline: "The production website for a freight logistics company, with quote and tracking flows.",
        description:
            "Client work: the production website for JM Global Logistics. A five-page React and Vite site with quote and tracking flows, a services overview and a container specification page with imperial and metric conversion.",
        year: "2026",
        category: "Web",
        status: "Live",
        tags: ["React", "Vite", "JavaScript", "Web3Forms"],
        github: "https://github.com/bananatruck/jmgloballogistics",
        demo: "https://www.jmgloballogistics.co.in/",
        demoLabel: "visit",
        image: "/project-previews/jm-global-logistics.webp",
        imageAlt: "The JM Global Logistics home page",
        sections: [
            {
                title: "Pages",
                body: "Home with the hero, quote panel, network and service preview; About; Services; Specifications, with container specs in imperial and metric; and Contact.",
            },
            {
                title: "How it is built",
                body: "React and Vite with a shared layout, a quote panel and modal, and a Web3Forms client for the quote and contact forms. A strict Content Security Policy limits what the page can load.",
            },
            {
                title: "Note",
                body: "This is a client site, live at jmgloballogistics.co.in. The code is public for reference but not licensed for reuse.",
            },
        ],
    },
    {
        slug: "barter",
        complexity: 22,
        title: "Barter",
        tagline: "Post what you have, browse a feed of what others are giving away, and save the things worth coming back to.",
        description:
            "A social trading app built with React, TypeScript, Vite and Appwrite. Users sign up, post items with photos, browse an infinite feed, search, save posts and edit their profile.",
        year: "2024",
        category: "Web",
        status: "Prototype",
        tags: ["React", "TypeScript", "Vite", "Appwrite", "TanStack Query", "Tailwind CSS"],
        github: "https://github.com/bananatruck/Barter",
        demo: "https://bananatruck.github.io/Barter/",
        demoLabel: "visit",
        image: "/project-previews/barter.webp",
        imageAlt: "The Barter site: good things deserve another life",
        embeddable: true,
        sections: [
            {
                title: "What it does",
                body: "Sign up, post items with photos, browse an infinite feed, search, save posts and edit your profile.",
            },
            {
                title: "How it is built",
                body: "React 18 and TypeScript on Vite, Appwrite for auth, database and file storage, TanStack Query for server state, and Tailwind CSS with shadcn/ui and Radix UI. Forms use React Hook Form with Zod.",
            },
            {
                title: "Security notes",
                body: "Appwrite project IDs are public by design in a client bundle, so all access control lives server-side. The README carries a hardening checklist: allowed platforms, owner-scoped document and file permissions, upload limits and no API keys in the frontend.",
            },
        ],
    },
    {
        slug: "fablefrog",
        complexity: 18,
        title: "FableFrog",
        tagline: "A child-safe storytelling chatbot that builds a story with a kid and narrates it out loud.",
        description:
            "An interactive, child-safe storytelling chatbot built in 36 hours at a hackathon. It stops at plot checkpoints to ask the child what should happen next, so the story is built with the kid rather than recited at them, and ElevenLabs narrates each part.",
        year: "2024",
        category: "Hackathon",
        status: "Archived",
        event: "UC Berkeley AI Hackathon 2024",
        team: "Team project",
        tags: ["Python", "Gradio", "OpenAI", "ElevenLabs"],
        github: "https://github.com/bananatruck/FableFrog",
        devpost: "https://devpost.com/software/storyteller-ai-h7ro1v",
        sections: [
            {
                title: "What it does",
                body: "A Gradio chat over a streaming OpenAI model, driven by a storyteller system prompt, with ElevenLabs text-to-speech narrating each finished reply.",
            },
            {
                title: "The storyteller prompt",
                body: "The main piece of work is a 20-rule persona: age-appropriate vocabulary, matching the story's mood to the child's, refusing offensive language by explaining why, keeping character names stable, and stopping at plot checkpoints to ask what happens next.",
            },
            {
                title: "Status",
                body: "The repository is an early snapshot of the project; the version that was built and demoed is written up on Devpost.",
            },
        ],
    },
];

/** Every project, most complex first. */
/** Kesh's own pick of top work, in his order. These lead every list and carry the star. */
const TOP = ["luyten", "devflow-agent", "barter", "launchguard", "nijello", "agent-passport"];

const ranked = [...unsorted].sort((a, b) => b.complexity - a.complexity);

/** Top work first, in Kesh's order, then everything else by complexity. */
export const projects: Project[] = [
    ...TOP.map((slug) => ({ ...ranked.find((p) => p.slug === slug)!, featured: true })),
    ...ranked.filter((p) => !TOP.includes(p.slug)),
];

export function getProject(slug: string): Project | undefined {
    return projects.find((p) => p.slug === slug);
}

/** Matches a project by slug or title, for the terminal commands. */
export function findProject(query: string): Project | undefined {
    const q = query.trim().toLowerCase();
    if (!q) return undefined;
    return (
        projects.find((p) => p.slug === q || p.title.toLowerCase() === q) ??
        projects.find((p) => p.slug.includes(q) || p.title.toLowerCase().includes(q))
    );
}

export function isInternalLink(url: string): boolean {
    return url.startsWith("/");
}
