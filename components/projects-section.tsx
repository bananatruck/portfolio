"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { ProjectCard, StatusDot } from "@/components/project-card";
import { ProjectModal } from "@/components/project-modal";
import { TerminalWindow } from "@/components/terminal-window";
import { CATEGORIES, findProject, projects, type Project, type ProjectCategory } from "@/lib/projects";

interface LogEntry {
    cmd?: string;
    text?: string | React.ReactNode;
    type?: "cmd" | "output" | "error" | "success";
}

type Filter = { kind: "all" } | { kind: "category"; value: ProjectCategory } | { kind: "tag"; value: string };

/** "hackathons", "hackathon", "tools", "apps" all name a category. */
function parseCategory(word: string): ProjectCategory | undefined {
    const w = word.toLowerCase();
    return CATEGORIES.find((c) => c.label.toLowerCase() === w || c.value.toLowerCase() === w)?.value;
}

function matches(project: Project, filter: Filter): boolean {
    if (filter.kind === "all") return true;
    if (filter.kind === "category") return project.category === filter.value;
    const tag = filter.value.toLowerCase();
    return project.tags.some((t) => t.toLowerCase() === tag);
}

function filterName(filter: Filter): string {
    if (filter.kind === "all") return "all";
    if (filter.kind === "category") return CATEGORIES.find((c) => c.value === filter.value)?.label.toLowerCase() ?? filter.value;
    return filter.value.toLowerCase();
}

const Prompt = () => (
    <>
        <span className="text-emerald-600 dark:text-emerald-500 font-bold">user@portfolio</span>
        <span className="hidden sm:inline text-foreground">:</span>
        <span className="hidden sm:inline text-foreground/70">~/all-projects</span>
        <span className="text-emerald-600 dark:text-emerald-500 font-bold">❯</span>
    </>
);

function ListHeading({ cmd, count }: { cmd: string; count: number }) {
    return (
        <div className="flex items-center justify-between gap-3 mb-4 font-mono text-xs sm:text-sm font-bold border-b border-foreground/30 pb-2">
            <span>
                <span className="text-emerald-500">❯</span> {cmd}
            </span>
            <span className="text-foreground/60 text-[11px] uppercase tracking-wider">{count} {count === 1 ? "project" : "projects"}</span>
        </div>
    );
}

export function ProjectsSection() {
    const router = useRouter();
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [filter, setFilter] = useState<Filter>({ kind: "all" });
    const [inputVal, setInputVal] = useState("");
    const [logs, setLogs] = useState<LogEntry[]>([
        { cmd: "ls -la --sort=date", type: "cmd" },
        { text: "[System: Interactive zsh shell ready. Type 'help' for available commands]", type: "success" },
    ]);
    const inputRef = useRef<HTMLInputElement>(null);

    const visible = useMemo(() => projects.filter((p) => matches(p, filter)), [filter]);
    const featured = visible.filter((p) => p.featured);
    const rest = visible.filter((p) => !p.featured);

    const openProject = useCallback((p: Project) => setSelectedProject(p), []);
    const closeProject = useCallback(() => setSelectedProject(null), []);

    const handleCommand = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = inputVal.trim();
        if (!trimmed) return;

        const newLogs: LogEntry[] = [...logs, { cmd: trimmed, type: "cmd" }];
        const parts = trimmed.split(/\s+/);
        const action = parts[0].toLowerCase();
        const arg = parts.slice(1).join(" ").toLowerCase();

        switch (action) {
            case "help":
                newLogs.push({
                    text: (
                        <div className="space-y-1 text-emerald-700 dark:text-emerald-400 font-mono text-xs">
                            <div>AVAILABLE COMMANDS:</div>
                            {[
                                ["help", "Show this menu"],
                                ["ls | projects", "List all projects"],
                                ["cat <name>", "Inspect a project (e.g. cat luyten)"],
                                ["open <name>", "Go to a project's info page (e.g. open nervtop)"],
                                ["filter <what>", "Filter by category or tag (e.g. filter hackathons, filter rust, filter all)"],
                                ["blog", "Open the blog"],
                                ["arch | neofetch", "Show Arch Linux system specs"],
                                ["research", "Show current research role & paper status"],
                                ["whoami", "Show developer bio"],
                                ["clear", "Clear terminal history"],
                            ].map(([name, desc]) => (
                                <div key={name} className="grid grid-cols-[9.5rem_1fr] sm:grid-cols-[11rem_1fr] gap-2">
                                    <span className="font-bold text-foreground">{name}</span>
                                    <span>{desc}</span>
                                </div>
                            ))}
                        </div>
                    ),
                    type: "output",
                });
                break;

            case "ls":
            case "projects":
                newLogs.push({
                    text: (
                        <div className="text-xs font-mono text-foreground/90 space-y-1">
                            <div className="text-foreground/60">total {projects.length}</div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
                                {projects.map((p) => (
                                    <button
                                        key={p.slug}
                                        type="button"
                                        onClick={() => setSelectedProject(p)}
                                        className="flex items-center gap-2 min-w-0 text-left hover:text-emerald-500"
                                    >
                                        {p.status ? <StatusDot status={p.status} /> : <span className="w-2" />}
                                        <span className="font-bold truncate">{p.slug}</span>
                                        <span className="text-foreground/50 text-[10px] shrink-0">
                                            {p.year} {p.category.toLowerCase()}
                                            {p.award ? " *winner*" : ""}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    ),
                    type: "output",
                });
                break;

            case "cat": {
                if (!arg) {
                    newLogs.push({ text: "Usage: cat <project-name> (e.g. cat luyten)", type: "error" });
                    break;
                }
                const match = findProject(arg);
                if (!match) {
                    newLogs.push({ text: `Project '${arg}' not found. Type 'ls' to see the list.`, type: "error" });
                    break;
                }
                setSelectedProject(match);
                newLogs.push({
                    text: (
                        <div className="p-2 border border-emerald-500/40 bg-emerald-500/10 font-mono text-xs space-y-1">
                            <div className="font-bold uppercase text-emerald-600 dark:text-emerald-400">=== {match.title} ===</div>
                            <div className="text-foreground/90">{match.tagline}</div>
                            <div className="text-[11px] text-foreground/70">TAGS: {match.tags.join(" | ")}</div>
                            <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold pt-1">
                                Opened the project details. Type &apos;open {match.slug}&apos; for the full page.
                            </div>
                        </div>
                    ),
                    type: "output",
                });
                break;
            }

            case "open": {
                const match = arg ? findProject(arg) : undefined;
                if (!match) {
                    newLogs.push({
                        text: arg ? `Project '${arg}' not found. Type 'ls' to see the list.` : "Usage: open <project-name> (e.g. open luyten)",
                        type: "error",
                    });
                    break;
                }
                newLogs.push({ text: `Opening /projects/${match.slug} ...`, type: "success" });
                router.push(`/projects/${match.slug}`);
                break;
            }

            case "filter": {
                if (!arg || arg === "all") {
                    setFilter({ kind: "all" });
                    newLogs.push({ text: "Filter reset to show ALL projects.", type: "success" });
                    break;
                }
                const category = parseCategory(arg);
                const next: Filter = category ? { kind: "category", value: category } : { kind: "tag", value: arg };
                const count = projects.filter((p) => matches(p, next)).length;
                if (count === 0) {
                    newLogs.push({ text: `No projects match '${arg}'. Try a category (hackathons, research, tools, web, apps) or a tag like rust.`, type: "error" });
                    break;
                }
                setFilter(next);
                newLogs.push({
                    text: `Grid filtered by ${category ? "category" : "tag"} '${filterName(next).toUpperCase()}': ${count} ${count === 1 ? "project" : "projects"}.`,
                    type: "success",
                });
                break;
            }

            case "blog":
                newLogs.push({ text: "Opening /blog ...", type: "success" });
                router.push("/blog");
                break;

            case "arch":
            case "neofetch":
                newLogs.push({
                    text: (
                        <pre className="text-[11px] text-emerald-600 dark:text-emerald-400 font-mono leading-tight overflow-x-auto">
{`       /\\         kesh@arch-linux
      /  \\        ---------------
     / /\\ \\       OS: Arch Linux x86_64
    / /  \\ \\      Kernel: 6.8.9-arch1-1
   / /    \\ \\     Uptime: 14 days, 2 hours
  / /  /\\  \\ \\    Shell: zsh 5.9
 / /  /  \\  \\ \\   WM: Hyprland / Wayland
/ /__/    \\__\\ \\  Terminal: Alacritty
\\/____________\\/  CPU: Full Stack & AI Systems Engine`}
                        </pre>
                    ),
                    type: "output",
                });
                break;

            case "whoami":
                newLogs.push({
                    text: "Keshav Jindal // Full Stack & AI Systems Engineer // Research Assistant @ CSULB // Long Beach, CA",
                    type: "output",
                });
                break;

            case "research":
                newLogs.push({
                    text: (
                        <div className="p-2 border border-emerald-500/40 bg-emerald-500/10 font-mono text-xs space-y-1">
                            <div className="font-bold uppercase text-emerald-600 dark:text-emerald-400">=== RESEARCH ASSISTANT // JUN 2026 - PRESENT ===</div>
                            <div className="text-foreground/90">California State University, Long Beach. Autonomous research agents.</div>
                            <div className="text-foreground/90">G.A.T.E.S.: every reported metric traced to a hashed execution run.</div>
                            <div className="text-[11px] text-foreground/70">PAPER: coming soon, pending peer review.</div>
                            <div className="text-[10px] font-bold pt-1">
                                <a href="/research" className="text-emerald-600 dark:text-emerald-400 underline underline-offset-2 hover:text-emerald-500">
                                    Open /research ↗
                                </a>
                            </div>
                        </div>
                    ),
                    type: "output",
                });
                break;

            case "clear":
                setLogs([]);
                setInputVal("");
                return;

            default:
                newLogs.push({
                    text: `zsh: command not found: ${trimmed}. Type 'help' for commands list.`,
                    type: "error",
                });
                break;
        }

        setLogs(newLogs);
        setInputVal("");
    };

    const chips: { label: string; filter: Filter }[] = [
        { label: "ALL", filter: { kind: "all" } },
        ...CATEGORIES.map((c) => ({ label: c.label.toUpperCase(), filter: { kind: "category", value: c.value } as Filter })),
    ];
    const isActive = (f: Filter) =>
        f.kind === filter.kind && (f.kind === "all" || (filter.kind !== "all" && f.value === filter.value));

    return (
        <div className="relative py-20 sm:py-24 bg-background">
            {/* Background image layer */}
            <div className="absolute inset-0 z-0 opacity-20 dark:opacity-10 grayscale dark:invert pointer-events-none">
                <Image src="/images/projects.webp" alt="" fill sizes="100vw" className="object-cover" />
            </div>
            {/* Subtle manga grid background */}
            <div className="absolute inset-0 z-1 opacity-10 pointer-events-none dark:hidden" style={{ backgroundImage: "radial-gradient(#000 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>
            <div className="absolute inset-0 z-1 opacity-10 pointer-events-none hidden dark:block" style={{ backgroundImage: "radial-gradient(#f5f5f0 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>

            <div className="max-w-7xl relative z-10 mx-auto px-4 sm:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6"
                >
                    <div>
                        <Badge variant="default" className="mb-3 bg-foreground text-background hover:bg-foreground border-foreground font-mono uppercase">
                            <span className="mr-2 text-emerald-400">●</span>
                            PROJECTS
                        </Badge>
                        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black mb-2 font-display uppercase tracking-wider">
                            <span className="text-foreground border-b-3 border-foreground">Featured Work</span>
                        </h1>
                        <p className="text-muted-foreground text-xs sm:text-sm max-w-xl font-mono mt-2 mb-1">
                            Systems, tools, hackathon builds and experiments. Open any card for the details.
                        </p>
                    </div>

                    {/* Category chips */}
                    <div role="group" aria-label="Filter projects by category" className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
                        {chips.map((c) => (
                            <button
                                key={c.label}
                                type="button"
                                aria-pressed={isActive(c.filter)}
                                onClick={() => setFilter(c.filter)}
                                className={`px-2.5 py-1 border transition-all ${
                                    isActive(c.filter)
                                        ? "bg-foreground text-background font-bold border-foreground shadow-[2px_2px_0px_0px_hsl(var(--foreground))]"
                                        : "border-foreground/40 text-foreground/70 hover:border-foreground hover:text-foreground"
                                }`}
                            >
                                {c.label}
                            </button>
                        ))}
                        {filter.kind === "tag" && (
                            <button
                                type="button"
                                onClick={() => setFilter({ kind: "all" })}
                                className="px-2.5 py-1 border bg-foreground text-background font-bold border-foreground"
                                aria-label={`Clear tag filter ${filter.value}`}
                            >
                                --{filter.value} ×
                            </button>
                        )}
                    </div>
                </motion.div>

                {/* Interactive Terminal View */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
                    <TerminalWindow title="zsh // interactive projects terminal">
                        {/* Command prompt */}
                        <form onSubmit={handleCommand} className="mb-4 flex items-center gap-2 font-mono text-xs sm:text-sm">
                            <Prompt />
                            <div className="flex-1 flex items-center min-w-0">
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={inputVal}
                                    onChange={(e) => setInputVal(e.target.value)}
                                    placeholder="type 'help', 'cat luyten', 'open nervtop'..."
                                    aria-label="Projects terminal command"
                                    autoCapitalize="off"
                                    autoCorrect="off"
                                    spellCheck={false}
                                    className="w-full min-w-0 bg-transparent text-foreground placeholder-foreground/40 outline-none border-b border-emerald-500/60 focus:border-emerald-400 font-mono py-0.5"
                                />
                                <span className="w-2 h-4 bg-emerald-400 animate-pulse ml-1 inline-block flex-shrink-0" />
                            </div>
                        </form>

                        {/* Terminal history */}
                        <div className="space-y-3 mb-6 font-mono text-xs sm:text-sm" aria-live="polite">
                            {logs.map((entry, idx) => (
                                <div key={idx} className="space-y-1">
                                    {entry.cmd && (
                                        <div className="flex items-center gap-2 font-bold min-w-0 flex-wrap">
                                            <Prompt />
                                            <span className="text-foreground break-all">{entry.cmd}</span>
                                        </div>
                                    )}
                                    {entry.text && (
                                        <div
                                            className={`pl-2 ${
                                                entry.type === "error"
                                                    ? "text-rose-500 dark:text-rose-400 font-bold"
                                                    : entry.type === "success"
                                                      ? "text-emerald-700 dark:text-emerald-400 font-bold"
                                                      : "text-foreground/90"
                                            }`}
                                        >
                                            {entry.text}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {featured.length > 0 && (
                            <div className="mt-8">
                                <ListHeading cmd={`ls ./featured${filter.kind === "all" ? "" : ` | grep ${filterName(filter)}`}`} count={featured.length} />
                                <div className="-mx-2 sm:mx-0 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
                                    {featured.map((project, index) => (
                                        <motion.div
                                            key={project.slug}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.6, delay: Math.min(index, 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                                        >
                                            <ProjectCard project={project} variant="featured" onOpen={openProject} />
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {rest.length > 0 && (
                            <div className="mt-12">
                                <ListHeading cmd={`ls ./more${filter.kind === "all" ? "" : ` | grep ${filterName(filter)}`}`} count={rest.length} />
                                <div className="-mx-2 sm:mx-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                                    {rest.map((project, index) => (
                                        <motion.div
                                            key={project.slug}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.6, delay: Math.min(index, 5) * 0.05, ease: [0.22, 1, 0.36, 1] }}
                                        >
                                            <ProjectCard project={project} onOpen={openProject} />
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </TerminalWindow>
                </motion.div>
            </div>

            <ProjectModal project={selectedProject} isOpen={!!selectedProject} onClose={closeProject} />
        </div>
    );
}
