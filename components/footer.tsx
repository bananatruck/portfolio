import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { identity } from "@/lib/profile";
import { LocalTime } from "@/components/site/local-time";

const link = "hover:underline underline-offset-4";

/** The closing panel: solid ink, the reverse of the page above it. */
export function Footer() {
    return (
        <footer className="relative w-full overflow-hidden border-t border-foreground bg-foreground pb-28 pt-12 text-background sm:pb-12">
            <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.12] invert dark:invert-0">
                <Image src="/manga-mountains.webp" alt="" fill sizes="100vw" className="object-cover object-bottom" />
            </div>

            <div className="relative mx-auto grid max-w-[70rem] gap-x-10 gap-y-8 px-5 sm:grid-cols-[minmax(0,1.5fr)_auto_auto_auto] sm:px-8">
                <div>
                    <p className="font-display text-2xl font-bold uppercase leading-none tracking-tight">{identity.short}</p>
                    <LocalTime className="mt-3 block font-mono text-xs opacity-60" />
                </div>

                <ul className="space-y-2 font-mono text-xs font-bold uppercase tracking-wider">
                    <li><Link href="/#about" className={link}>About</Link></li>
                    <li><Link href="/projects" className={link}>Projects</Link></li>
                    <li><Link href="/story" className={link}>Story</Link></li>
                </ul>

                <ul className="space-y-2 font-mono text-xs font-bold uppercase tracking-wider">
                    <li><Link href="/research" className={link}>Research</Link></li>
                    <li><Link href="/blog" className={link}>Blog</Link></li>
                    <li><a href={identity.resume} download className={link}>Resume</a></li>
                </ul>

                <div className="sm:text-right">
                    <div className="flex gap-1 sm:justify-end">
                        <a href={`mailto:${identity.email}`} aria-label="Email" className="grid h-9 w-9 place-items-center border border-background/30 hover:bg-background hover:text-foreground"><Mail aria-hidden className="h-4 w-4" /></a>
                        <a href={identity.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-9 w-9 place-items-center border border-background/30 hover:bg-background hover:text-foreground"><Github aria-hidden className="h-4 w-4" /></a>
                        <a href={identity.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-9 w-9 place-items-center border border-background/30 hover:bg-background hover:text-foreground"><Linkedin aria-hidden className="h-4 w-4" /></a>
                    </div>
                    <p className="mt-4 font-mono text-[11px] opacity-60">© {new Date().getFullYear()} {identity.name}</p>
                </div>
            </div>
        </footer>
    );
}
