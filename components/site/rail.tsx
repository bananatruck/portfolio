import Link from "next/link";
import { Download, Github, Linkedin, Mail } from "lucide-react";
import { identity } from "@/lib/profile";
import { OsSwitch } from "@/components/os-switch";
import { PixelPortrait } from "./pixel-portrait";
import ThemeToggle from "@/components/ThemeToggle";
import { CoffeeChat } from "./coffee-chat";
import { LocalTime } from "./local-time";
import { SectionNav } from "./section-nav";

type Item = { id: string; label: string };

/**
 * The left rail of the home page: who this is, how to reach him, and where you
 * are on the page. On small screens it becomes the intro block at the top.
 */
export function Rail({ sections }: { sections: Item[] }) {
    return (
        <aside className="relative z-40 shrink-0 border-foreground bg-background px-5 pb-8 pt-[5.5rem] sm:px-8 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[21rem] lg:flex-col lg:border-r lg:px-8 lg:pb-8 lg:pt-8">
            <div className="rise">
                <div className="hidden items-center justify-between lg:flex">
                    <OsSwitch />
                    <div className="flex items-center gap-1">
                        <a href={identity.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-9 w-9 place-items-center hover:bg-foreground hover:text-background">
                            <Github aria-hidden className="h-[18px] w-[18px]" />
                        </a>
                        <a href={identity.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-9 w-9 place-items-center hover:bg-foreground hover:text-background">
                            <Linkedin aria-hidden className="h-[18px] w-[18px]" />
                        </a>
                    </div>
                </div>

                <div className="flex items-center gap-4 lg:mt-8 lg:block">
                    {/* On phones the portrait sits small beside the name instead of filling the first screen. */}
                    <div className="w-16 shrink-0 self-start border border-foreground lg:hidden">
                        <PixelPortrait src="/images/kesh-portrait.png" width={96} height={128} alt="Pixel portrait of Keshav Jindal" />
                    </div>
                    <div className="min-w-0">
                    <h1 className="font-name text-[2.0625rem] font-normal leading-[1.05] tracking-[-0.005em]">
                        <span>{identity.name}</span>
                    </h1>
                    {/* On phones the statement right below already says this. */}
                    <p className="mt-3 hidden font-mono text-xs text-foreground/70 lg:block">{identity.role}</p>
                    </div>
                </div>

                <div className="mt-8 hidden flex-wrap items-center gap-x-4 gap-y-4 lg:flex">
                    <a href={identity.resume} download className="ink-button !px-3 !py-2">
                        Resume
                        <Download aria-hidden className="h-3.5 w-3.5" />
                    </a>
                    <a href={`mailto:${identity.email}`} className="inline-flex items-center gap-1.5 font-mono text-xs hover:underline underline-offset-4">
                        <Mail aria-hidden className="h-3.5 w-3.5" />
                        {identity.email}
                    </a>
                </div>

                <CoffeeChat className="mt-4 hidden lg:flex" />
            </div>

            <div className="hidden flex-1 items-start pt-12 lg:flex">
                <SectionNav items={sections} />
            </div>

            <div className="hidden items-end justify-between gap-4 lg:flex">
                <div className="space-y-2 font-mono text-[11px] text-foreground/60">
                    <p className="flex gap-3">
                        <Link href="/story" className="hover:text-foreground hover:underline underline-offset-4">story</Link>
                        <Link href="/projects" aria-label="All projects" className="hover:text-foreground hover:underline underline-offset-4">projects</Link>
                    </p>
                    <LocalTime className="block" />
                </div>
                <ThemeToggle />
            </div>
        </aside>
    );
}
