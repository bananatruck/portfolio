import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Elsewhere } from "@/components/site/elsewhere-gate";
import { PixelPortrait } from "@/components/site/pixel-portrait";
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
    { id: "research", label: "Research" },
    { id: "blog", label: "Blog" },
];

const more = "inline-flex items-center gap-1.5 font-mono text-xs font-bold underline decoration-foreground/40 underline-offset-4 hover:decoration-foreground";

export default function Home() {
    const featured = projects.filter((p) => p.featured);
    const posts = getPosts().slice(0, 3);
    const headline = skills.flatMap((g) => g.items.slice(0, 2)).slice(0, 9).join(", ");

    return (
        <>
            <div className="lg:flex">
                <Rail sections={SECTIONS} />

                <div className="min-w-0 flex-1">
                    <div className="mx-auto max-w-[66rem] px-5 sm:px-8 lg:px-14">
                        <section id="about" aria-labelledby="about-title" className="scroll-mt-20 pb-16 lg:pt-12">
                            <SectionHeading id="about-title" title="About" />

                            <div className="grid gap-x-10 gap-y-7 sm:grid-cols-[minmax(0,16rem)_minmax(0,1fr)]">
                                <div className="max-w-[16rem] self-start border border-foreground">
                                    <PixelPortrait src="/images/kesh-portrait.png" width={96} height={128} alt="Pixel portrait of Keshav Jindal" />
                                </div>

                                <div>
                                    <p className="max-w-[30ch] font-display text-[1.45rem] font-normal leading-[1.22] tracking-tight sm:text-[1.8rem]">
                                        {identity.statement}
                                    </p>
                                    <p className="mt-4 flex items-center gap-2.5 font-mono text-xs text-foreground/65">
                                        <span aria-hidden className="h-2 w-2 shrink-0 bg-foreground motion-safe:animate-[k-blink_1.2s_steps(1)_infinite]" />
                                        {identity.availability}
                                    </p>
                                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                                        <Link href="/story" aria-label="Devlog: read my story" className="paper-button">devlog</Link>
                                        <Link href="/projects" aria-label={`All ${projects.length} projects`} className={more}>
                                            projects <ArrowRight aria-hidden className="h-3.5 w-3.5" />
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            <details className="group mt-8 border-y border-foreground/25 py-3">
                                <summary className="flex cursor-pointer list-none items-baseline gap-4 font-mono text-xs [&::-webkit-details-marker]:hidden">
                                    <span className="font-bold">skills</span>
                                    <span className="min-w-0 flex-1 truncate text-foreground/60 group-open:invisible">{headline}</span>
                                    <span className="shrink-0 underline underline-offset-4 group-open:hidden">show</span>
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
                            <SectionHeading id="projects-title" title="Projects">
                                <Link href="/projects" aria-label={`All ${projects.length} projects`} className={more}>
                                    more <ArrowRight aria-hidden className="h-3.5 w-3.5" />
                                </Link>
                            </SectionHeading>

                            <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
                                {featured.map((project, i) => (
                                    <WorkCard key={project.slug} project={project} lead={i === 0 && featured.length % 2 === 1} sizes={i === 0 ? "(min-width: 1024px) 58rem, 100vw" : "(min-width: 1024px) 28rem, (min-width: 640px) 50vw, 100vw"} priority={i < 2} />
                                ))}
                            </div>

                        </section>

                        <section id="research" aria-labelledby="research-title" className="scroll-mt-20 pb-24">
                            <SectionHeading id="research-title" title="Research" />
                            <p className="max-w-[60ch] font-display text-xl font-normal leading-snug tracking-tight sm:text-2xl">
                                Research agents regularly report numbers their experiments never produced. G.A.T.E.S. stops a number at the door unless it traces back to a run.
                            </p>
                            <p className="mb-8 mt-4 font-mono text-xs text-foreground/60">Research Assistant at CSULB. Paper pending peer review.</p>
                            <SystemDiagram diagram={diagrams.gates} />
                            <div className="mt-8">
                                <Link href="/research" aria-label="Writeup: read the research" className="paper-button">writeup</Link>
                            </div>
                        </section>

                        <section id="blog" aria-labelledby="blog-title" className="scroll-mt-20 pb-24">
                            <SectionHeading id="blog-title" title="Blog" />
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
                                <Link href="/blog" aria-label="All notes" className={more}>notes <ArrowRight aria-hidden className="h-3.5 w-3.5" /></Link>
                            </div>
                        </section>
                    </div>
                </div>
            </div>

            <Elsewhere />
        </>
    );
}
