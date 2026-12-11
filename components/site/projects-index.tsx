"use client";

import { useState } from "react";
import { CATEGORIES, projects, type ProjectCategory } from "@/lib/projects";
import { WorkCard } from "./work-card";

type Filter = "all" | ProjectCategory;

/** Every project, filtered by kind. The counts tell you what is behind each chip before you press it. */
export function ProjectsIndex() {
    const [filter, setFilter] = useState<Filter>("all");
    const chips: { value: Filter; label: string; count: number }[] = [
        { value: "all", label: "All", count: projects.length },
        ...CATEGORIES.map((c) => ({ value: c.value as Filter, label: c.label, count: projects.filter((p) => p.category === c.value).length })),
    ];
    const shown = filter === "all" ? projects : projects.filter((p) => p.category === filter);

    return (
        <>
            <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-1.5 font-mono text-xs font-bold uppercase tracking-wider">
                {chips.map((chip) => {
                    const on = chip.value === filter;
                    return (
                        <button
                            key={chip.value}
                            type="button"
                            aria-pressed={on}
                            onClick={() => setFilter(chip.value)}
                            className={`inline-flex items-center gap-2 border px-3 py-1.5 transition-colors ${on ? "border-foreground bg-foreground text-background" : "border-foreground/40 text-foreground/75 hover:border-foreground hover:bg-foreground hover:text-background"}`}
                        >
                            {chip.label}
                            <span className={on ? "opacity-70" : "opacity-50"}>{chip.count}</span>
                        </button>
                    );
                })}
            </div>

            <p aria-live="polite" className="sr-only">{shown.length} projects shown</p>

            <div className="mt-10 grid gap-x-9 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {shown.map((project, i) => (
                    <WorkCard key={project.slug} project={project} priority={i < 3} />
                ))}
            </div>
        </>
    );
}
