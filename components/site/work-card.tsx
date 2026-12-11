import Image from "next/image";
import Link from "next/link";
import type { Project, ProjectStatus } from "@/lib/projects";
import { HoverClip } from "./hover-clip";

/** Status without colour: solid ink is live, screentone is in progress, an outline is not running. */
export function StatusMark({ status }: { status: ProjectStatus }) {
    const fill =
        status === "Live" || status === "Released" ? "bg-foreground" : status === "In progress" ? "tone" : status === "Prototype" ? "tone-soft" : "bg-transparent";
    return (
        <span className="inline-flex items-center gap-1.5">
            <span aria-hidden className={`h-2 w-2 border border-foreground ${fill}`} />
            {status}
        </span>
    );
}

export function awardLine(project: Project): string | undefined {
    if (!project.award) return undefined;
    return project.event ? `Winner / ${project.event}` : project.award;
}

/** A 7 by 7 pixel star, drawn as runs of squares so it stays crisp at any size. */
const STAR = ["...#...", "..###..", "#######", ".#####.", "..###..", ".##.##.", ".#...#."];

/**
 * Featured work: a square ink tile with a paper star, and the award (when there is one)
 * set directly beside it as one strip.
 */
export function FeaturedMark({ award, className = "" }: { award?: string; className?: string }) {
    return (
        <span className={`flex items-stretch bg-foreground text-background ${className}`}>
            <span role="img" aria-label="Featured" className="grid w-[22px] shrink-0 place-items-center self-stretch py-1">
                <svg aria-hidden viewBox="0 0 7 7" width="14" height="14" shapeRendering="crispEdges" fill="currentColor">
                    {STAR.flatMap((row, y) => row.split("").map((c, x) => (c === "#" ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" /> : null)))}
                </svg>
            </span>
            {award && <span className="border-l border-background/40 px-2 py-1 font-mono text-[10px] font-bold uppercase leading-[14px] tracking-wider">{award}</span>}
        </span>
    );
}

/** The picture slot. Projects without a screenshot get a typeset cover instead of an empty box. */
export function WorkCover({ project, sizes, priority }: { project: Project; sizes: string; priority?: boolean }) {
    if (project.image) {
        return <Image src={project.image} alt={project.imageAlt ?? `${project.title} preview`} fill sizes={sizes} priority={priority} unoptimized={project.image.endsWith(".svg")} className="work-shot object-cover object-top" />;
    }
    return (
        <div className="tone-soft absolute inset-0 flex flex-col justify-between p-4">
            <span className="w-fit bg-background px-1.5 font-mono text-[11px] text-foreground/70">~/projects/{project.slug}</span>
            <span className="w-fit max-w-full bg-background px-2 py-1 font-display text-2xl font-bold uppercase leading-none tracking-tight sm:text-3xl">{project.title}</span>
        </div>
    );
}

export function WorkCard({ project, sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw", priority, lead }: { project: Project; sizes?: string; priority?: boolean; lead?: boolean }) {
    const award = awardLine(project);
    return (
        <Link href={`/projects/${project.slug}`} className={`work-card ${lead ? "sm:col-span-2" : ""}`}>
            <div data-vt={`vt-cover-${project.slug}`} className={`work-frame relative aspect-[16/10] overflow-hidden border border-foreground bg-background ${lead ? "sm:aspect-[21/9]" : ""}`}>
                <WorkCover project={project} sizes={sizes} priority={priority} />
                {project.clip && <HoverClip src={project.clip} />}
                {project.featured ? (
                    <FeaturedMark award={award} className="absolute left-0 top-0 z-[2]" />
                ) : (
                    award && <span className="absolute left-0 top-0 z-[2] bg-foreground px-2 py-1 font-mono text-[10px] font-bold uppercase leading-[14px] tracking-wider text-background">{award}</span>
                )}
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-3 border-b border-foreground pb-1.5">
                <h3 data-vt={`vt-title-${project.slug}`} className="min-w-0 font-display text-lg font-bold leading-tight">
                    <span className="work-title">{project.title}</span>
                </h3>
                <span className="shrink-0 font-mono text-[11px] text-foreground/60">
                    {project.category.toLowerCase()} {project.year}
                </span>
            </div>
            <p className="mt-2 font-read text-sm leading-relaxed text-foreground/70">{project.tagline}</p>
        </Link>
    );
}
