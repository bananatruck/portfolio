import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Decode } from "@/components/site/decode";
import { ElsewhereGate } from "@/components/site/elsewhere-gate";
import { SectionHeading } from "@/components/site/entry-list";
import { Rail } from "@/components/site/rail";
import { SystemDiagram } from "@/components/site/system-diagram";
import { WorkCard } from "@/components/site/work-card";
import { diagrams } from "@/lib/diagrams";
import { formatPostDate, getPosts, postHref } from "@/lib/posts";
import { identity, skills } from "@/lib/profile";
import { projects } from "@/lib/projects";

const SECTIONS = [
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "blog", label: "Blog" },
    { id: "research", label: "Research" },
];

const more = "inline-flex items-center gap-1.5 font-mono text-xs font-bold underline decoration-foreground/40 underline-offset-4 hover:decoration-foreground";

export default function Home() {
    const featured = projects.filter((p) => p.featured).slice(0, 6);
    const posts = getPosts().slice(0, 3);
    const headline = skills.flatMap((g) => g.items.slice(0, 2)).slice(0, 9).join(", ");

    return (
        <>
            <div className="lg:flex">
                <Rail sections={SECTIONS} />

                <div className="min-w-0 flex-1">
                    <div className="mx-auto max-w-[66rem] px-5 sm:px-8 lg:px-14">
                        <section id="about" aria-labelledby="about-title" className="scroll-mt-20 pb-16 lg:pt-12">
                            <SectionHeading id="about-title" title="About" path="~/about" />

                            <div className="grid gap-x-9 gap-y-6 sm:grid-cols-[9.5rem_minmax(0,1fr)]">
                                <figure className="w-[9.5rem] self-start border border-foreground shadow-[4px_4px_0px_0px_hsl(var(--foreground))]">
                                    <figcaption className="flex items-center justify-between bg-foreground px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-background">
                                        <span>kesh.png</span>
                                        <span aria-hidden>96 x 128</span>
                                    </figcaption>
                                    <Image
                                        src="/images/kesh-portrait.png"
                                        alt="Pixel portrait of Keshav Jindal"
                                        width={96}
                                        height={128}
                                        priority
                                        unoptimized
                                        className="pixelated block h-auto w-full"
                                    />
                                </figure>

                                <div>
                                    <p className="max-w-[34ch] font-display text-[1.35rem] font-normal leading-[1.25] tracking-tight sm:text-[1.6rem]">
                                        <Decode text={identity.statement} />
                                    </p>
                                    <p className="mt-4 flex items-center gap-2.5 font-mono text-xs text-foreground/65">
                                        <span aria-hidden className="h-2 w-2 shrink-0 bg-foreground motion-safe:animate-[k-blink_1.2s_steps(1)_infinite]" />
                                        {identity.availability}
                                    </p>
                                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                                        <Link href="/story" className="paper-button">Read my story</Link>
                                        <Link href="/projects" className={more}>
                                            All {projects.length} projects <ArrowRight aria-hidden className="h-3.5 w-3.5" />
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            <details className="group mt-8 border-y border-foreground/25 py-3">
                                <summary className="flex cursor-pointer list-none items-baseline gap-4 font-mono text-xs [&::-webkit-details-marker]:hidden">
                                    <span className="font-bold">skills</span>
                                    <span className="min-w-0 flex-1 truncate text-foreground/60 group-open:invisible">{headline}</span>
                                    <span className="shrink-0 underline underline-offset-4 group-open:hidden">show all</span>
                                    <span className="hidden shrink-0 underline underline-offset-4 group-open:inline">hide</span>
                                </summary>
                                <dl className="mt-5 grid gap-x-10 gap-y-4 pb-2 sm:grid-cols-2 lg:grid-cols-3">
                                    {skills.map((group) => (
                                        <div key={group.label}>
                                            <dt className="font-mono text-[11px] text-foreground/55">{group.label}</dt>
                                            <dd className="mt-1 font-read text-sm leading-relaxed">{group.items.join(", ")}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </details>
                        </section>

                        <section id="projects" aria-labelledby="projects-title" className="scroll-mt-20 pb-24">
                            <SectionHeading id="projects-title" title="Projects" path="~/projects" />

                            <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
                                {featured.map((project, i) => (
                                    <WorkCard key={project.slug} project={project} sizes="(min-width: 1024px) 28rem, (min-width: 640px) 50vw, 100vw" priority={i < 2} />
                                ))}
                            </div>

                            <div className="mt-14 flex justify-center">
                                <Link href="/projects" className="paper-button">See all {projects.length} projects</Link>
                            </div>
                        </section>

                        <section id="blog" aria-labelledby="blog-title" className="scroll-mt-20 pb-24">
                            <SectionHeading id="blog-title" title="Blog" path="~/blog" />
                            <ul className="divide-y divide-foreground/15">
                                {posts.map((post) => (
                                    <li key={post.slug}>
                                        <Link href={postHref(post)} className="group grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[7.5rem_minmax(0,1fr)]">
                                            <span className="pt-1 font-mono text-xs text-foreground/55">{formatPostDate(post.date)}</span>
                                            <span>
                                                <span className="font-display text-lg font-bold leading-snug group-hover:underline underline-offset-4">{post.title}</span>
                                                <span className="mt-1 block max-w-[62ch] font-read text-[0.95rem] leading-relaxed text-foreground/75">{post.summary}</span>
                                            </span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-6">
                                <Link href="/blog" className={more}>All notes <ArrowRight aria-hidden className="h-3.5 w-3.5" /></Link>
                            </div>
                        </section>

                        <section id="research" aria-labelledby="research-title" className="scroll-mt-20 pb-24">
                            <SectionHeading id="research-title" title="Research" path="~/research" />
                            <p className="max-w-[60ch] font-display text-xl font-normal leading-snug tracking-tight sm:text-2xl">
                                Research agents regularly report numbers their experiments never produced. G.A.T.E.S. stops a number at the door unless it traces back to a run.
                            </p>
                            <p className="mb-8 mt-4 font-mono text-xs text-foreground/60">Research Assistant at CSULB. Paper pending peer review.</p>
                            <SystemDiagram diagram={diagrams.gates} />
                            <div className="mt-8">
                                <Link href="/research" className="paper-button">Read the research</Link>
                            </div>
                        </section>
                    </div>
                </div>
            </div>

            <ElsewhereGate />
        </>
    );
}
