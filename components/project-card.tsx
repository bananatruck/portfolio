"use client";

import Image from "next/image";
import { Info, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project, ProjectStatus } from "@/lib/projects";

const STATUS_DOT: Record<ProjectStatus, string> = {
    Live: "bg-emerald-500 shadow-[0_0_6px_#10b981]",
    Released: "bg-emerald-500",
    Prototype: "bg-amber-400",
    "In progress": "border-2 border-emerald-500 bg-transparent",
    Archived: "bg-foreground/30",
};

export function StatusDot({ status, className }: { status: ProjectStatus; className?: string }) {
    return <span aria-hidden className={cn("inline-block w-2 h-2 rounded-full shrink-0", STATUS_DOT[status], className)} />;
}

/** "Winner, SpacetimeDB sponsor track" at "Cal Hacks 13.0" reads as "Winner / Cal Hacks 13.0". */
export function ribbonText(project: Project): string | undefined {
    if (!project.award) return undefined;
    const head = project.award.split(",")[0];
    return project.event ? `${head} / ${project.event}` : head;
}

/** The screenshot, or a terminal `cat README.md` panel when a project has none. */
export function ProjectPreview({
    project,
    sizes,
    priority,
    className,
    imgClassName,
}: {
    project: Project;
    sizes: string;
    priority?: boolean;
    className?: string;
    imgClassName?: string;
}) {
    return (
        <div className={cn("relative overflow-hidden bg-neutral-950", className)}>
            {project.image ? (
                <Image
                    src={project.image}
                    alt={project.imageAlt ?? `${project.title} screenshot`}
                    fill
                    sizes={sizes}
                    priority={priority}
                    className={cn("object-cover object-top", imgClassName)}
                />
            ) : (
                <div className="absolute inset-0 p-5 sm:p-6 font-mono text-left bg-[radial-gradient(#ffffff14_1px,transparent_1.2px)] [background-size:6px_6px]">
                    <p className="text-xs text-neutral-400">
                        <span className="text-emerald-400">❯</span> cat README.md
                    </p>
                    <p className="mt-3 text-lg sm:text-xl font-bold text-neutral-100"># {project.title}</p>
                    <p className="mt-2 font-read text-sm leading-relaxed text-neutral-300 line-clamp-4">{project.tagline}</p>
                    <p className="mt-3 text-[11px] text-emerald-400/80">{project.tags.slice(0, 4).map((t) => `--${t.toLowerCase().replace(/\s+/g, "-")}`).join(" ")}</p>
                </div>
            )}
        </div>
    );
}

function MetaLine({ project }: { project: Project }) {
    return (
        <div className="flex items-center justify-between gap-3 font-mono text-[11px] font-bold text-foreground/70">
            <span className="flex items-center gap-1.5 min-w-0">
                <Terminal className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span className="truncate">~/projects/{project.slug}</span>
            </span>
            <span className="shrink-0 uppercase tracking-wider">
                {project.year} · {project.category}
            </span>
        </div>
    );
}

function Footer({ project }: { project: Project }) {
    return (
        <div className="flex items-center justify-between gap-3 pt-4 mt-auto font-mono text-[11px] font-bold uppercase tracking-wider">
            <span className="flex items-center gap-2 text-foreground/70">
                {project.status && (
                    <>
                        <StatusDot status={project.status} />
                        {project.status}
                    </>
                )}
            </span>
            <span className="flex items-center gap-1 text-foreground/70 group-hover:text-emerald-500 transition-colors">
                <Info className="w-3.5 h-3.5" /> info
            </span>
        </div>
    );
}

function Tags({ tags, max }: { tags: string[]; max: number }) {
    return (
        <div className="flex flex-wrap gap-1.5">
            {tags.slice(0, max).map((tag) => (
                <span
                    key={tag}
                    className="text-[10px] font-mono text-foreground/70 border border-foreground/40 px-1.5 py-0.5 group-hover:border-foreground/70 transition-colors"
                >
                    --{tag.toLowerCase().replace(/\s+/g, "-")}
                </span>
            ))}
        </div>
    );
}

interface ProjectCardProps {
    project: Project;
    variant?: "featured" | "default";
    onOpen: (project: Project) => void;
}

export function ProjectCard({ project, variant = "default", onOpen }: ProjectCardProps) {
    const ribbon = ribbonText(project);
    const label = `${project.title}: open project details`;

    if (variant === "featured") {
        return (
            <button
                type="button"
                onClick={() => onOpen(project)}
                aria-label={label}
                className="group relative flex flex-col h-full w-full text-left manga-panel focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-500"
            >
                <ProjectPreview
                    project={project}
                    sizes="(min-width: 1024px) 560px, (min-width: 768px) 45vw, 92vw"
                    className="aspect-[16/10] w-full border-b border-foreground"
                    imgClassName="grayscale contrast-[1.05] transition-[filter,transform] duration-500 group-hover:grayscale-0 group-hover:scale-[1.02]"
                />
                {ribbon && (
                    <span className="absolute top-3 left-0 z-10 bg-emerald-500 text-black border border-black border-l-0 px-2.5 py-1 font-mono text-[10px] sm:text-[11px] font-black uppercase tracking-widest shadow-[3px_3px_0px_0px_#000]">
                        {ribbon}
                    </span>
                )}
                <div className="flex flex-col flex-1 p-5 sm:p-6">
                    <MetaLine project={project} />
                    <h3 className="mt-3 mb-2 text-xl sm:text-2xl font-black text-foreground font-display uppercase tracking-wide flex items-center gap-2">
                        <span className="text-emerald-500 transition-transform duration-300 group-hover:translate-x-0.5">❯</span>
                        <span className="group-hover:underline decoration-2 underline-offset-4">{project.title}</span>
                    </h3>
                    <p className="text-sm text-foreground/80 font-read leading-relaxed font-medium mb-4">{project.tagline}</p>
                    <Tags tags={project.tags} max={5} />
                    <Footer project={project} />
                </div>
            </button>
        );
    }

    return (
        <button
            type="button"
            onClick={() => onOpen(project)}
            aria-label={label}
            className="group relative flex flex-col h-full w-full text-left manga-panel p-5 sm:p-6 min-h-[220px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-500"
        >
            <MetaLine project={project} />
            <h3 className="mt-3 mb-2 text-lg font-black text-foreground font-mono uppercase flex items-center gap-2">
                <span className="text-emerald-500 transition-transform duration-300 group-hover:translate-x-0.5">❯</span>
                <span className="group-hover:underline decoration-2 underline-offset-4">{project.title}</span>
            </h3>
            {ribbon && (
                <span className="self-start mb-2 bg-emerald-500 text-black px-1.5 py-0.5 font-mono text-[10px] font-black uppercase tracking-widest">
                    {ribbon}
                </span>
            )}
            <p className="text-xs text-foreground/80 mb-4 line-clamp-3 font-read leading-relaxed font-medium">{project.tagline}</p>
            <Tags tags={project.tags} max={4} />
            <Footer project={project} />
        </button>
    );
}
