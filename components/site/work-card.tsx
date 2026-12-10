import Image from "next/image";
import Link from "next/link";
import type { Project, ProjectStatus } from "@/lib/projects";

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

export function WorkCard({ project, sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw", priority }: { project: Project; sizes?: string; priority?: boolean }) {
    const award = awardLine(project);
    return (
        <Link href={`/projects/${project.slug}`} className="work-card">
            <div className="work-frame relative aspect-[16/10] overflow-hidden border border-foreground bg-background">
                <WorkCover project={project} sizes={sizes} priority={priority} />
                {award && (
                    <span className="absolute left-0 top-0 bg-foreground px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-background">{award}</span>
                )}
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-3 border-b border-foreground pb-1.5">
                <h3 className="min-w-0 font-display text-lg font-bold leading-tight">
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
