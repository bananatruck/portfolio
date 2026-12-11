"use client";

import { flushSync } from "react-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CATEGORIES, findProject, projects, type Project, type ProjectCategory } from "@/lib/projects";
import { WorkCard } from "./work-card";

type Filter = { kind: "all" } | { kind: "featured" } | { kind: "category"; value: ProjectCategory } | { kind: "tag"; value: string };

const ALL: Filter = { kind: "all" };

/** Pages the command line can jump to by name. */
const PAGES: Record<string, string> = { whoami: "/about", blog: "/blog", research: "/research", story: "/story" };

const HELP = "ls, filter <category|tag|featured>, open <name>, cat <name>, clear, whoami, blog, research, story";

const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, "-");

/** "hackathons", "hackathon", "tools", "apps" all name a category; any project tag names a tag. */
function parseFilter(word: string): Filter | undefined {
    const w = norm(word);
    if (!w) return undefined;
    if (w === "all") return ALL;
    if (w === "featured" || w === "starred" || w === "star") return { kind: "featured" };
    const category = CATEGORIES.find((c) => norm(c.label) === w || norm(c.value) === w)?.value;
    if (category) return { kind: "category", value: category };
    const tag = projects.flatMap((p) => p.tags).find((t) => norm(t) === w);
    return tag ? { kind: "tag", value: tag } : undefined;
}

function matches(project: Project, filter: Filter): boolean {
    if (filter.kind === "all") return true;
    if (filter.kind === "featured") return !!project.featured;
    if (filter.kind === "category") return project.category === filter.value;
    return project.tags.some((t) => norm(t) === norm(filter.value));
}

function describe(filter: Filter, count: number): string {
    const n = `${count} ${count === 1 ? "project" : "projects"}`;
    if (filter.kind === "all") return n;
    if (filter.kind === "featured") return `${n} featured`;
    if (filter.kind === "category") return `${n} in ${CATEGORIES.find((c) => c.value === filter.value)?.label.toLowerCase() ?? filter.value}`;
    return `${n} tagged ${filter.value}`;
}

/** The filter a line of input asks for, if any: "filter rust", "tools", "typescript". */
function filterFromInput(text: string): Filter | undefined {
    const [head, ...rest] = text.trim().split(/\s+/);
    if (!head) return undefined;
    if (head.toLowerCase() === "filter") return parseFilter(rest.join(" "));
    if (head.toLowerCase() in PAGES && rest.length === 0) return undefined;
    return parseFilter(text);
}

/** Every project, filtered by kind from the chips or the command line. Both drive the same filter. */
export function ProjectsIndex() {
    const router = useRouter();
    const [filter, setFilter] = useState<Filter>(ALL);
    const gridRef = useRef<HTMLDivElement>(null);
    const [input, setInput] = useState("");
    const [output, setOutput] = useState(`${projects.length} projects`);
    const [history, setHistory] = useState<string[]>([]);
    const [cursor, setCursor] = useState<number | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const chips: { filter: Filter; label: string; count: number }[] = [
        { filter: ALL, label: "All", count: projects.length },
        ...CATEGORIES.map((c) => ({ filter: { kind: "category", value: c.value } as Filter, label: c.label, count: projects.filter((p) => p.category === c.value).length })),
    ];
    const shown = useMemo(() => projects.filter((p) => matches(p, filter)), [filter]);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
            const t = e.target as HTMLElement | null;
            if (t && (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName))) return;
            e.preventDefault();
            inputRef.current?.focus();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    // A filter change runs in a view transition: cards that stay slide to their new place,
    // cards that leave fade out and new ones fade in. Without the API it simply swaps.
    const apply = (next: Filter) => {
        const update = () => {
            setFilter(next);
            setOutput(describe(next, projects.filter((p) => matches(p, next)).length));
        };
        const start = (document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } }).startViewTransition?.bind(document);
        if (!start || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return update();
        const named: HTMLElement[] = [];
        const name = () => {
            gridRef.current?.querySelectorAll<HTMLElement>("a.work-card").forEach((card) => {
                const r = card.getBoundingClientRect();
                const slug = card.getAttribute("href")?.split("/").pop();
                if (!slug || r.bottom < 0 || r.top > window.innerHeight) return;
                card.style.viewTransitionName = `vt-card-${slug}`;
                card.style.setProperty("view-transition-class", "vt-card");
                named.push(card);
            });
        };
        const clear = () => {
            named.forEach((card) => {
                card.style.viewTransitionName = "";
                card.style.removeProperty("view-transition-class");
            });
            named.length = 0;
        };
        name();
        const transition = start(() => {
            flushSync(update);
            clear();
            name();
        });
        transition.finished.catch(() => {}).finally(clear);
    };

    const onType = (text: string) => {
        setInput(text);
        setCursor(null);
        const live = filterFromInput(text);
        if (live) apply(live);
    };

    const run = (line: string) => {
        const [head = "", ...rest] = line.split(/\s+/);
        const cmd = head.toLowerCase();
        const arg = rest.join(" ");

        if (cmd === "ls" && !arg) return apply(ALL);
        if (cmd === "clear" && !arg) return apply(ALL);
        if (cmd === "help") return setOutput(HELP);
        if (cmd in PAGES && !arg) {
            setOutput(`cd ${PAGES[cmd]}`);
            return router.push(PAGES[cmd]);
        }
        if (cmd === "open" || cmd === "cat") {
            if (!arg) return setOutput(`usage: ${cmd} <name>`);
            const project = findProject(arg);
            if (!project) return setOutput(`no project matches "${arg}"`);
            setOutput(`opening ${project.slug}`);
            return router.push(`/projects/${project.slug}`);
        }
        if (cmd === "filter") {
            if (!arg) return setOutput("usage: filter <category|tag>");
            const next = parseFilter(arg);
            return next ? apply(next) : setOutput(`no project matches "${arg}"`);
        }
        const bare = parseFilter(line);
        if (bare) return apply(bare);
        setOutput(`command not found: ${head}. try help`);
    };

    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const line = input.trim();
        if (!line) return;
        setHistory((h) => [...h, line]);
        setCursor(null);
        setInput("");
        run(line);
    };

    const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Escape") {
            e.preventDefault();
            setInput("");
            setCursor(null);
        } else if (e.key === "ArrowUp" && history.length) {
            e.preventDefault();
            const i = cursor === null ? history.length - 1 : Math.max(0, cursor - 1);
            setCursor(i);
            setInput(history[i]);
        } else if (e.key === "ArrowDown" && cursor !== null) {
            e.preventDefault();
            const i = cursor + 1;
            if (i >= history.length) {
                setCursor(null);
                setInput("");
            } else {
                setCursor(i);
                setInput(history[i]);
            }
        }
    };

    const same = (a: Filter, b: Filter) => {
        if (a.kind === "all" || a.kind === "featured" || b.kind === "all" || b.kind === "featured") return a.kind === b.kind;
        return a.kind === b.kind && a.value === b.value;
    };

    return (
        <>
            <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-1.5 font-mono text-xs font-bold uppercase tracking-wider">
                {chips.map((chip) => {
                    const on = same(chip.filter, filter);
                    return (
                        <button
                            key={chip.label}
                            type="button"
                            aria-pressed={on}
                            onClick={() => apply(chip.filter)}
                            className={`inline-flex items-center gap-2 border px-3 py-1.5 transition-colors ${on ? "border-foreground bg-foreground text-background" : "border-foreground/40 text-foreground/75 hover:border-foreground hover:bg-foreground hover:text-background"}`}
                        >
                            {chip.label}
                            <span className={on ? "opacity-70" : "opacity-50"}>{chip.count}</span>
                        </button>
                    );
                })}
            </div>

            <form onSubmit={onSubmit} className="mt-5 font-mono">
                <label className="flex items-center gap-2 border-y border-foreground/25 py-3 transition-colors focus-within:border-foreground/60">
                    <span aria-hidden className="shrink-0 text-xs font-bold sm:text-sm">
                        kesh@site:~/projects$
                    </span>
                    <span className="sr-only">Command</span>
                    <input
                        ref={inputRef}
                        value={input}
                        onChange={(e) => onType(e.target.value)}
                        onKeyDown={onKeyDown}
                        placeholder="ls, filter tools, open luyten, help"
                        autoComplete="off"
                        autoCapitalize="off"
                        autoCorrect="off"
                        spellCheck={false}
                        enterKeyHint="go"
                        style={{ outline: "none" }}
                        className="min-w-0 flex-1 bg-transparent text-base text-foreground placeholder:text-foreground/40 sm:text-sm"
                    />
                </label>
                <p aria-live="polite" className="mt-2 min-h-[1.25rem] text-xs text-foreground/70">
                    {output}
                </p>
            </form>

            <div ref={gridRef} className="mt-8 grid gap-x-9 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {shown.map((project, i) => (
                    <WorkCard key={project.slug} project={project} priority={i < 3} />
                ))}
            </div>
        </>
    );
}
