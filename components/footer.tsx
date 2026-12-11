import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { identity } from "@/lib/profile";
import { LocalTime } from "@/components/site/local-time";

const link = "hover:underline underline-offset-4";
const icon = "grid h-9 w-9 place-items-center border border-background/40 hover:bg-background hover:text-foreground";

/** The footer is the drawing itself: the links sit in the ink of the tree line. */
export function Footer() {
    return (
        <footer className="relative h-[31rem] w-full overflow-hidden bg-background sm:h-[27rem]">
            <Image src="/footer-mountains.webp" alt="" fill sizes="100vw" className="object-cover object-[center_100%] sm:object-[center_75%] mix-blend-multiply dark:mix-blend-screen dark:invert" />
            <div aria-hidden className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-background to-transparent" />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-[19rem] bg-gradient-to-t sm:h-56 from-foreground via-foreground/85 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 pb-12 text-background sm:pb-9">
                <div className="mx-auto flex max-w-[70rem] flex-wrap items-end justify-between gap-x-10 gap-y-6 px-5 sm:px-8">
                    <div>
                        <p className="font-display text-2xl font-bold uppercase leading-none tracking-tight">{identity.short}</p>
                        <LocalTime className="mt-2 block font-mono text-xs opacity-70" />
                    </div>

                    <nav aria-label="Footer" className="grid w-full grid-cols-3 gap-x-6 gap-y-3 font-mono text-xs uppercase tracking-wider sm:flex sm:w-auto sm:flex-wrap sm:gap-y-2">
                        <Link href="/#about" className={link}>About</Link>
                        <Link href="/projects" className={link}>Projects</Link>
                        <Link href="/research" className={link}>Research</Link>
                        <Link href="/blog" className={link}>Blog</Link>
                        <Link href="/story" className={link}>Story</Link>
                        <a href={identity.resume} download className={link}>Resume</a>
                    </nav>

                    <div className="flex items-center gap-4">
                        <div className="flex gap-1">
                            <a href={`mailto:${identity.email}`} aria-label="Email" className={icon}><Mail aria-hidden className="h-4 w-4" /></a>
                            <a href={identity.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={icon}><Github aria-hidden className="h-4 w-4" /></a>
                            <a href={identity.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={icon}><Linkedin aria-hidden className="h-4 w-4" /></a>
                        </div>
                        <p className="font-mono text-[11px] opacity-70">© {new Date().getFullYear()}</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
