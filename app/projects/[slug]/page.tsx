import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { OnThisPage } from "@/components/site/section-nav";
import { StatusMark, awardLine } from "@/components/site/work-card";
import { getProject, isInternalLink, projects } from "@/lib/projects";
import { DemoPanel } from "./demo-panel";

type Params = { params: { slug: string } };

export function generateStaticParams() {
    return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
    const project = getProject(params.slug);
    if (!project) return {};
    const title = `${project.title} - Kesh`;
    return {
        metadataBase: new URL("https://bananatruck.site"),
        title,
        description: project.tagline,
        openGraph: {
            title,
            description: project.tagline,
            images: project.image ? [{ url: project.image, alt: project.imageAlt ?? project.title }] : undefined,
        },
    };
}

const anchor = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const heading = "mb-5 border-b border-foreground pb-2 font-mono text-xs font-bold";
const metaLabel = "font-mono text-[11px] text-foreground/55";

export default function ProjectPage({ params }: Params) {
    const project = getProject(params.slug);
    if (!project) notFound();

    const index = projects.indexOf(project);
    const prev = projects[(index - 1 + projects.length) % projects.length];
    const next = projects[(index + 1) % projects.length];
    const award = awardLine(project);

    const links: { href: string; label: string; internal?: boolean }[] = [];
    if (project.demo) links.push({ href: project.demo, label: project.demoLabel ?? "Live demo", internal: isInternalLink(project.demo) });
    if (project.github) links.push({ href: project.github, label: "Source on GitHub" });
    if (project.devpost) links.push({ href: project.devpost, label: "Devpost" });
    if (project.eventUrl) links.push({ href: project.eventUrl, label: "Event page" });

    const sections = [{ id: "overview", title: "Overview", body: project.description }, ...project.sections.map((s) => ({ id: anchor(s.title), ...s }))];

    return (
        <article className="mx-auto max-w-[70rem] px-5 pb-24 pt-24 sm:px-8 sm:pt-28">
            <Link href="/projects" className="inline-flex items-center gap-1.5 font-mono text-xs font-bold hover:underline underline-offset-4">
                <ArrowLeft aria-hidden className="h-3.5 w-3.5" /> All projects
            </Link>

            <header className="mt-10">
                {award && <p className="mb-4 w-fit bg-foreground px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-background">{project.award}</p>}
                <p className="font-mono text-xs text-foreground/50">~/projects/{project.slug}</p>
                <h1 className="mt-2 font-display text-5xl font-bold uppercase leading-none tracking-tighter sm:text-6xl">{project.title}</h1>

                <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-y border-foreground py-6 sm:grid-cols-4">
                    <div>
                        <dt className={metaLabel}>when</dt>
                        <dd className="mt-1 font-read">{[project.event, project.year].filter(Boolean).join(", ")}</dd>
                    </div>
                    <div>
                        <dt className={metaLabel}>kind</dt>
                        <dd className="mt-1 font-read">{project.category}</dd>
                    </div>
                    <div>
                        <dt className={metaLabel}>team</dt>
                        <dd className="mt-1 font-read">{project.team ? project.team.replace(/^with /, "Me, ") : "Me"}</dd>
                    </div>
                    {project.status && (
                        <div>
                            <dt className={metaLabel}>status</dt>
                            <dd className="mt-1 font-read"><StatusMark status={project.status} /></dd>
                        </div>
                    )}
                    <div className="col-span-2">
                        <dt className={metaLabel}>stack</dt>
                        <dd className="mt-1 font-read leading-relaxed">{project.tags.join(", ")}</dd>
                    </div>
                    <div className="col-span-2">
                        <dt className={metaLabel}>links</dt>
                        <dd className="mt-1 flex flex-wrap gap-x-5 gap-y-1 font-read">
                            {links.length === 0 && <span className="text-foreground/60">Private for now</span>}
                            {links.map((l) =>
                                l.internal ? (
                                    <Link key={l.href} href={l.href} className="underline decoration-foreground/40 underline-offset-4 hover:decoration-foreground">{l.label}</Link>
                                ) : (
                                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 underline decoration-foreground/40 underline-offset-4 hover:decoration-foreground">
                                        {l.label}
                                        <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
                                    </a>
                                ),
                            )}
                        </dd>
                    </div>
                </dl>
            </header>

            <div className="mt-12 grid gap-x-16 lg:grid-cols-[minmax(0,46rem)_11rem] lg:justify-between">
                <div>
                    <p className="font-display text-[1.6rem] font-medium leading-[1.2] tracking-tight sm:text-[1.9rem]">{project.tagline}</p>

                    {(project.image || project.demo) && (
                        <div className="mt-10">
                            <DemoPanel project={project} />
                        </div>
                    )}

                    <div className="mt-14 space-y-14">
                        {sections.map((section) => (
                            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-24">
                                <h2 id={`${section.id}-title`} className={heading}>{section.title.toLowerCase()}</h2>
                                <p className="max-w-[66ch] font-read text-[1.02rem] leading-[1.75] text-foreground/85">{section.body}</p>
                            </section>
                        ))}
                    </div>

                    <nav aria-label="More projects" className="mt-16 grid grid-cols-3 items-end border-t border-foreground pt-6 font-mono text-xs">
                        <Link href={`/projects/${prev.slug}`} className="group justify-self-start">
                            <span className="flex items-center gap-1 text-foreground/50"><ArrowLeft aria-hidden className="h-3 w-3" /> previous</span>
                            <span className="mt-1 block font-display text-lg font-bold leading-tight group-hover:underline underline-offset-4">{prev.title}</span>
                        </Link>
                        <Link href="/projects" className="justify-self-center pb-1 font-bold hover:underline underline-offset-4">All projects</Link>
                        <Link href={`/projects/${next.slug}`} className="group justify-self-end text-right">
                            <span className="flex items-center justify-end gap-1 text-foreground/50">next <ArrowRight aria-hidden className="h-3 w-3" /></span>
                            <span className="mt-1 block font-display text-lg font-bold leading-tight group-hover:underline underline-offset-4">{next.title}</span>
                        </Link>
                    </nav>
                </div>

                <aside className="hidden lg:block">
                    <div className="sticky top-28">
                        <OnThisPage items={sections.map((s) => ({ id: s.id, label: s.title }))} />
                    </div>
                </aside>
            </div>
        </article>
    );
}
