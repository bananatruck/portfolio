import Image from "next/image";
import Link from "next/link";
import { AboutSection } from "@/components/about-section";
import { Decode } from "@/components/site/decode";
import { EntryList, SectionHeading } from "@/components/site/entry-list";
import { Rail } from "@/components/site/rail";
import { WorkCard } from "@/components/site/work-card";
import { identity, leadership, skills } from "@/lib/profile";
import { projects } from "@/lib/projects";

const SECTIONS = [
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "leadership", label: "Leadership" },
    { id: "elsewhere", label: "Elsewhere" },
];

export default function Home() {
    const featured = projects.filter((p) => p.featured).slice(0, 6);

    return (
        <div className="lg:flex">
            <Rail sections={SECTIONS} />

            <div className="min-w-0 flex-1">
                <div className="mx-auto max-w-[66rem] px-5 sm:px-8 lg:px-14">
                    <section id="about" aria-labelledby="about-title" className="scroll-mt-20 pb-24 lg:pt-12">
                        <SectionHeading id="about-title" title="About" path="~/about" />

                        <div className="grid gap-x-10 gap-y-8 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)]">
                            <figure className="self-start border border-foreground shadow-[5px_5px_0px_0px_hsl(var(--foreground))]">
                                <figcaption className="flex items-center justify-between bg-foreground px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-background">
                                    <span>project.exe</span>
                                    <span aria-hidden className="tracking-[0.3em]">_□✕</span>
                                </figcaption>
                                <div className="relative aspect-[16/10] bg-black md:aspect-square">
                                    <Image
                                        src="/images/project-exe-hero.webp"
                                        alt="Pixel art of two hands reaching toward each other through a program window"
                                        fill
                                        priority
                                        sizes="(min-width: 768px) 17rem, 100vw"
                                        className="object-cover contrast-125"
                                    />
                                </div>
                            </figure>

                            <div>
                                <p className="font-display text-[1.6rem] font-medium leading-[1.18] tracking-tight sm:text-[2.05rem]">
                                    <Decode text={identity.statement} />
                                </p>
                                <p className="mt-5 flex items-center gap-2.5 font-mono text-xs text-foreground/70">
                                    <span aria-hidden className="h-2 w-2 shrink-0 bg-foreground motion-safe:animate-[k-blink_1.2s_steps(1)_infinite]" />
                                    {identity.availability}
                                </p>

                                <div className="mt-9">
                                    <h3 className="border-b border-foreground pb-2 font-mono text-xs font-bold">skills</h3>
                                    <dl className="mt-5 grid gap-x-10 gap-y-5 sm:grid-cols-2">
                                        {skills.map((group) => (
                                            <div key={group.label}>
                                                <dt className="font-mono text-[11px] text-foreground/55">{group.label}</dt>
                                                <dd className="mt-1 font-read text-[0.95rem] leading-relaxed">{group.items.join(", ")}</dd>
                                            </div>
                                        ))}
                                    </dl>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 flex justify-center">
                            <Link href="/story" className="paper-button">Read my story</Link>
                        </div>
                    </section>

                    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-20 pb-24">
                        <SectionHeading id="projects-title" title="Projects" path="~/projects" />
                        <p className="-mt-3 mb-8 font-mono text-xs text-foreground/60">Featured work. Every card opens the full write-up.</p>

                        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
                            {featured.map((project, i) => (
                                <WorkCard key={project.slug} project={project} sizes="(min-width: 1024px) 28rem, (min-width: 640px) 50vw, 100vw" priority={i < 2} />
                            ))}
                        </div>

                        <div className="mt-14 flex justify-center">
                            <Link href="/projects" className="paper-button">See all {projects.length} projects</Link>
                        </div>
                    </section>

                    <section id="leadership" aria-labelledby="leadership-title" className="scroll-mt-20 pb-24">
                        <SectionHeading id="leadership-title" title="Leadership" path="~/story#leadership" />
                        <EntryList entries={leadership} />
                        <div className="mt-8">
                            <Link href="/story#experience" className="font-mono text-xs font-bold underline decoration-foreground/40 underline-offset-4 hover:decoration-foreground">
                                Experience and awards are in my story
                            </Link>
                        </div>
                    </section>
                </div>

                <section id="elsewhere" className="scroll-mt-14">
                    <AboutSection />
                </section>
            </div>
        </div>
    );
}
