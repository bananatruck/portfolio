import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Cpu, ExternalLink, Github, Link2, Terminal, Trophy } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { StatusDot } from "@/components/project-card";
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

const panel = "border border-foreground bg-background shadow-[3px_3px_0px_0px_hsl(var(--foreground))]";
const chip = "inline-flex items-center gap-1.5 border border-foreground/50 bg-background px-2 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-foreground/85";
const linkButton =
    "flex items-center justify-between gap-3 border border-foreground px-3 py-2.5 font-mono text-xs font-bold uppercase tracking-wider shadow-[2px_2px_0px_0px_hsl(var(--foreground))] hover:bg-foreground hover:text-background transition-colors";

function fileName(title: string) {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default function ProjectPage({ params }: Params) {
    const project = getProject(params.slug);
    if (!project) notFound();

    const index = projects.indexOf(project);
    const prev = projects[(index - 1 + projects.length) % projects.length];
    const next = projects[(index + 1) % projects.length];

    const links: { href: string; label: string; icon: typeof Github; internal?: boolean }[] = [];
    if (project.demo) links.push({ href: project.demo, label: project.demoLabel ?? "Live demo", icon: ExternalLink, internal: isInternalLink(project.demo) });
    if (project.github) links.push({ href: project.github, label: "Source on GitHub", icon: Github });
    if (project.devpost) links.push({ href: project.devpost, label: "Devpost", icon: ExternalLink });
    if (project.eventUrl) links.push({ href: project.eventUrl, label: "Event page", icon: Link2 });

    return (
        <article className="relative pt-24 pb-20 sm:pt-28 bg-background text-foreground">
            {/* The same dot grid as the home page sections */}
            <div aria-hidden className="absolute inset-0 opacity-10 pointer-events-none dark:hidden" style={{ backgroundImage: "radial-gradient(#000 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
            <div aria-hidden className="absolute inset-0 opacity-10 pointer-events-none hidden dark:block" style={{ backgroundImage: "radial-gradient(#f5f5f0 1px, transparent 1px)", backgroundSize: "20px 20px" }} />

            <div className="relative max-w-6xl mx-auto px-4 sm:px-8">
                <Link
                    href="/#projects"
                    className="inline-flex items-center gap-2 mb-8 font-mono text-xs font-bold uppercase tracking-widest hover:underline decoration-2 underline-offset-4"
                >
                    <ArrowLeft className="w-3.5 h-3.5" /> All projects
                </Link>

                {/* Header */}
                <header className="mb-10 max-w-4xl">
                    <Badge variant="default" className="mb-4 bg-foreground text-background hover:bg-foreground border-foreground font-mono uppercase">
                        <span className="mr-2 text-emerald-400">●</span>
                        Project · {project.category}
                    </Badge>
                    {project.award && (
                        <p className="flex w-fit items-center gap-2 mb-4 bg-emerald-500 text-black border border-black px-3 py-1.5 font-mono text-xs sm:text-sm font-black uppercase tracking-widest shadow-[3px_3px_0px_0px_hsl(var(--foreground))]">
                            <Trophy className="w-4 h-4 shrink-0" />
                            {project.award}
                        </p>
                    )}
                    <h1 className="text-4xl sm:text-6xl font-black font-display uppercase tracking-tighter leading-none mb-5 break-words">
                        <span className="border-b-3 border-foreground">{project.title}</span>
                    </h1>
                    <p className="font-read text-lg sm:text-xl leading-snug font-semibold text-foreground/90 mb-6">{project.tagline}</p>
                    <div className="flex flex-wrap gap-2">
                        {project.event &&
                            (project.eventUrl ? (
                                <a href={project.eventUrl} target="_blank" rel="noopener noreferrer" className={`${chip} hover:border-foreground hover:underline underline-offset-2`}>
                                    {project.event} <ExternalLink className="w-3 h-3" />
                                </a>
                            ) : (
                                <span className={chip}>{project.event}</span>
                            ))}
                        {project.team && <span className={`${chip} normal-case`}>{project.team}</span>}
                        <span className={chip}>{project.year}</span>
                        {project.status && (
                            <span className={chip}>
                                <StatusDot status={project.status} /> {project.status}
                            </span>
                        )}
                    </div>
                </header>

                {/* Demo */}
                <section aria-label="Demo" className="mb-12">
                    <DemoPanel project={project} />
                </section>

                <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-12">
                    <div className="min-w-0">
                        {/* Overview */}
                        <div className={`${panel} p-5 sm:p-6 mb-8`}>
                            <div className="flex items-center gap-1.5 mb-3">
                                <Terminal className="w-4 h-4 text-emerald-500" />
                                <span className="text-[11px] font-mono font-bold text-foreground/70">~/projects/{project.slug}/README.md</span>
                            </div>
                            <p className="font-read text-base sm:text-lg leading-relaxed text-foreground/90">{project.description}</p>
                        </div>

                        {/* Numbered sections */}
                        <div className="space-y-6">
                            {project.sections.map((section, i) => {
                                const n = String(i + 1).padStart(2, "0");
                                return (
                                    <section key={section.title} className={panel}>
                                        <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-2.5 border-b border-foreground font-mono text-[11px] font-bold">
                                            <span className="text-foreground/70 truncate">
                                                <span className="text-emerald-500">❯</span> cat {n}-{fileName(section.title)}.md
                                            </span>
                                            <span className="text-foreground/50 shrink-0">
                                                {n}/{String(project.sections.length).padStart(2, "0")}
                                            </span>
                                        </div>
                                        <div className="p-5 sm:p-6">
                                            <h2 className="flex items-baseline gap-3 text-xl sm:text-2xl font-black font-display uppercase tracking-wide mb-3">
                                                <span className="font-mono text-sm text-emerald-600 dark:text-emerald-500">{n}</span>
                                                {section.title}
                                            </h2>
                                            <p className="font-read text-sm sm:text-base leading-relaxed text-foreground/85 max-w-[68ch]">{section.body}</p>
                                        </div>
                                    </section>
                                );
                            })}
                        </div>
                    </div>

                    {/* Side: stack and links */}
                    <aside className="mt-10 lg:mt-0 space-y-6 lg:sticky lg:top-24 lg:self-start">
                        <div className={`${panel} p-5`}>
                            <h2 className="flex items-center gap-2 mb-3 font-mono text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-500">
                                <Cpu className="w-4 h-4" /> Stack
                            </h2>
                            <div className="flex flex-wrap gap-1.5">
                                {project.tags.map((tag) => (
                                    <span key={tag} className="font-mono text-xs border border-foreground/40 bg-foreground/5 px-2 py-0.5">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className={`${panel} p-5`}>
                            <h2 className="flex items-center gap-2 mb-3 font-mono text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-500">
                                <Link2 className="w-4 h-4" /> Links
                            </h2>
                            {links.length > 0 ? (
                                <div className="space-y-2.5">
                                    {links.map(({ href, label, icon: Icon, internal }) =>
                                        internal ? (
                                            <Link key={href} href={href} className={linkButton}>
                                                {label} <ArrowRight className="w-4 h-4 shrink-0" />
                                            </Link>
                                        ) : (
                                            <a key={href} href={href} target="_blank" rel="noopener noreferrer" className={linkButton}>
                                                {label} <Icon className="w-4 h-4 shrink-0" />
                                            </a>
                                        ),
                                    )}
                                </div>
                            ) : (
                                <p className="font-mono text-xs text-foreground/60">Private repository, no public links yet.</p>
                            )}
                        </div>
                    </aside>
                </div>

                {/* Prev / next */}
                <nav aria-label="More projects" className="mt-16 pt-8 border-t-2 border-foreground grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Link href={`/projects/${prev.slug}`} className={`group ${panel} p-4 sm:p-5 hover:-translate-y-1 transition-transform`}>
                        <span className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-foreground/60">
                            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" /> Previous
                        </span>
                        <span className="block mt-1.5 font-display text-lg sm:text-xl font-black uppercase tracking-wide">{prev.title}</span>
                        <span className="mt-1 font-read text-xs text-foreground/70 line-clamp-1">{prev.tagline}</span>
                    </Link>
                    <Link href={`/projects/${next.slug}`} className={`group ${panel} p-4 sm:p-5 sm:text-right hover:-translate-y-1 transition-transform`}>
                        <span className="flex items-center sm:justify-end gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-foreground/60">
                            Next <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                        <span className="block mt-1.5 font-display text-lg sm:text-xl font-black uppercase tracking-wide">{next.title}</span>
                        <span className="mt-1 font-read text-xs text-foreground/70 line-clamp-1">{next.tagline}</span>
                    </Link>
                </nav>
            </div>
        </article>
    );
}
