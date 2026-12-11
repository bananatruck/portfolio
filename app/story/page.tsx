import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Download } from "lucide-react";
import { EntryList } from "@/components/site/entry-list";
import { OnThisPage } from "@/components/site/section-nav";
import { awards, experience, identity, leadership, story } from "@/lib/profile";

export const metadata: Metadata = {
    title: "My story - Kesh",
    description: "How Keshav Jindal got from rooting Android phones to researching autonomous research agents: story, experience, leadership and awards.",
};

const TOC = [
    { id: "story", label: "Story" },
    { id: "experience", label: "Experience" },
    { id: "leadership", label: "Leadership" },
    { id: "awards", label: "Awards" },
];

const heading = "mb-8 flex items-end justify-between border-b border-foreground pb-2 font-mono text-xs font-bold";

export default function StoryPage() {
    return (
        <article className="mx-auto max-w-[70rem] px-5 pb-24 pt-24 sm:px-8 sm:pt-28">
            <Link href="/" className="inline-flex items-center gap-1.5 font-mono text-xs font-bold hover:underline underline-offset-4">
                <ArrowLeft aria-hidden className="h-3.5 w-3.5" /> home
            </Link>

            <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-x-16 lg:grid-cols-[minmax(0,44rem)_11rem] lg:justify-between">
                <div>
                    <section id="story" className="scroll-mt-24 pb-20">
                        <p className="font-mono text-xs text-foreground/50">~/story</p>
                        <h1 data-vt="vt-story" className="mt-2 w-fit font-display text-5xl font-bold uppercase leading-none tracking-tighter sm:text-6xl">My story</h1>

                        <p className="mt-10 font-display text-[1.6rem] font-normal leading-[1.2] tracking-tight sm:text-[1.9rem]">{story.lead}</p>

                        <div className="mt-8 space-y-5 font-read text-[1.02rem] leading-[1.75] text-foreground/85">
                            {story.paragraphs.map((p) => (
                                <p key={p.slice(0, 24)} className="max-w-[64ch]">{p}</p>
                            ))}
                        </div>

                        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs font-bold">
                            <Link href="/blog/pokemon-rom-hacks" aria-label="Origins: the ROM hacks that got me here" className="underline decoration-foreground/40 underline-offset-4 hover:decoration-foreground">origins</Link>
                            <Link href="/#elsewhere" aria-label="Timeline: the whole path, year by year" className="underline decoration-foreground/40 underline-offset-4 hover:decoration-foreground">timeline</Link>
                        </div>
                    </section>

                    <section id="experience" aria-labelledby="experience-title" className="scroll-mt-24 pb-20">
                        <h2 id="experience-title" className={heading}>experience</h2>
                        <EntryList entries={experience} />
                    </section>

                    <section id="leadership" aria-labelledby="leadership-title" className="scroll-mt-24 pb-20">
                        <h2 id="leadership-title" className={heading}>leadership</h2>
                        <EntryList entries={leadership} />
                    </section>

                    <section id="awards" aria-labelledby="awards-title" className="scroll-mt-24 pb-16">
                        <h2 id="awards-title" className={heading}>awards</h2>
                        <ul className="divide-y divide-foreground/15">
                            {awards.map((award) => (
                                <li key={award.title} className="grid gap-x-8 py-3.5 sm:grid-cols-[7.5rem_minmax(0,1fr)]">
                                    <span className="font-mono text-xs text-foreground/55 sm:pt-1">{award.when}</span>
                                    {award.href ? (
                                        <Link href={award.href} className="font-read underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground">{award.title}</Link>
                                    ) : (
                                        <span className="font-read">{award.title}</span>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </section>

                    <nav aria-label="More" className="grid grid-cols-3 items-end border-t border-foreground pt-6 font-mono text-xs">
                        <Link href="/" className="group justify-self-start">
                            <span className="flex items-center gap-1 text-foreground/50"><ArrowLeft aria-hidden className="h-3 w-3" /> back</span>
                            <span className="mt-1 block font-display text-lg font-bold group-hover:underline underline-offset-4">Home</span>
                        </Link>
                        <a href={identity.resume} download className="inline-flex items-center gap-1.5 justify-self-center pb-1 font-bold hover:underline underline-offset-4">
                            Resume <Download aria-hidden className="h-3.5 w-3.5" />
                        </a>
                        <Link href="/projects" className="group justify-self-end text-right">
                            <span className="flex items-center justify-end gap-1 text-foreground/50">next <ArrowRight aria-hidden className="h-3 w-3" /></span>
                            <span className="mt-1 block font-display text-lg font-bold group-hover:underline underline-offset-4">Projects</span>
                        </Link>
                    </nav>
                </div>

                <aside className="hidden lg:block">
                    <div className="sticky top-28">
                        <OnThisPage items={TOC} />
                    </div>
                </aside>
            </div>
        </article>
    );
}
