import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { identity } from "@/lib/profile";
import { LocalTime } from "@/components/site/local-time";

const link = "hover:underline underline-offset-4";

/**
 * The footer is a strip of one drawing that fades out of whatever is above it and back into the
 * page, so there is no edge. Its colours follow the theme (see .site-footer in globals.css).
 */
export function Footer() {
    return (
        <footer className="site-footer relative h-[17rem] w-full overflow-hidden sm:h-[14rem]">
            <div aria-hidden className="site-footer-dots absolute inset-0" />
            <Image src="/footer-summit.webp" alt="" fill sizes="100vw" className="site-footer-art object-cover object-[68%_41%]" />

            <div className="absolute inset-x-0 bottom-0 pb-7 sm:pb-6">
                <div className="mx-auto flex max-w-[70rem] flex-wrap items-end justify-between gap-x-10 gap-y-5 px-5 sm:px-8">
                    <div>
                        <p className="font-name text-[1.5rem] font-normal leading-none">{identity.short}</p>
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
                            <a href={`mailto:${identity.email}`} aria-label="Email" className="f-icon grid h-9 w-9 place-items-center"><Mail aria-hidden className="h-4 w-4" /></a>
                            <a href={identity.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="f-icon grid h-9 w-9 place-items-center"><Github aria-hidden className="h-4 w-4" /></a>
                            <a href={identity.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="f-icon grid h-9 w-9 place-items-center"><Linkedin aria-hidden className="h-4 w-4" /></a>
                        </div>
                        <p className="font-mono text-[11px] opacity-70">© {new Date().getFullYear()}</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
