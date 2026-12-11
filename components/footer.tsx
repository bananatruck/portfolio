import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { identity } from "@/lib/profile";
import { LocalTime } from "@/components/site/local-time";

const link = "hover:underline underline-offset-4";
const icon = "grid h-9 w-9 place-items-center border border-background/30 hover:bg-background hover:text-foreground";

/** The closing panel: ink mountains that run down into a solid ink block. */
export function Footer() {
    return (
        <footer className="relative w-full">
            {/* The trees at the bottom of the drawing are solid ink, so they join the block below without a seam. */}
            <div aria-hidden className="relative h-36 overflow-hidden sm:h-48 lg:h-56">
                <Image src="/footer-mountains.webp" alt="" fill sizes="100vw" className="object-cover object-bottom mix-blend-multiply dark:mix-blend-screen dark:invert" />
                <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-background to-transparent" />
            </div>

            <div className="bg-foreground pb-28 pt-10 text-background sm:pb-12">
                <div className="mx-auto grid max-w-[70rem] gap-x-10 gap-y-8 px-5 sm:grid-cols-[minmax(0,1.5fr)_auto_auto_auto] sm:px-8">
                    <div>
                        <p className="font-display text-2xl font-bold uppercase leading-none tracking-tight">{identity.short}</p>
                        <LocalTime className="mt-3 block font-mono text-xs opacity-60" />
                    </div>

                    <ul className="space-y-2 font-mono text-xs uppercase tracking-wider">
                        <li><Link href="/#about" className={link}>About</Link></li>
                        <li><Link href="/projects" className={link}>Projects</Link></li>
                        <li><Link href="/story" className={link}>Story</Link></li>
                    </ul>

                    <ul className="space-y-2 font-mono text-xs uppercase tracking-wider">
                        <li><Link href="/research" className={link}>Research</Link></li>
                        <li><Link href="/blog" className={link}>Blog</Link></li>
                        <li><a href={identity.resume} download className={link}>Resume</a></li>
                    </ul>

                    <div className="sm:text-right">
                        <div className="flex gap-1 sm:justify-end">
                            <a href={`mailto:${identity.email}`} aria-label="Email" className={icon}><Mail aria-hidden className="h-4 w-4" /></a>
                            <a href={identity.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={icon}><Github aria-hidden className="h-4 w-4" /></a>
                            <a href={identity.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={icon}><Linkedin aria-hidden className="h-4 w-4" /></a>
                        </div>
                        <p className="mt-4 font-mono text-[11px] opacity-60">© {new Date().getFullYear()} {identity.name}</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
