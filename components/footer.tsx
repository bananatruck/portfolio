import { identity } from "@/lib/profile";

const link = "opacity-60 underline-offset-4 hover:underline hover:opacity-100";

/**
 * A quiet strip: the email, GitHub, LinkedIn and the year, nothing else. It takes the colour of
 * whatever sits above it, the page or Elsewhere, so there is no edge (see .site-footer in globals.css).
 */
export function Footer() {
    return (
        <footer className="site-footer relative w-full overflow-hidden">
            <div aria-hidden className="site-footer-dots absolute inset-0" />
            <div className="site-footer-row relative mx-auto flex max-w-[70rem] flex-wrap items-center justify-between gap-x-5 gap-y-2 px-5 py-8 font-mono text-[11px] sm:px-8">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                    <a href={`mailto:${identity.email}`} className={link}>{identity.email}</a>
                    <a href={identity.github} target="_blank" rel="noopener noreferrer" className={link}>github</a>
                    <a href={identity.linkedin} target="_blank" rel="noopener noreferrer" className={link}>linkedin</a>
                </div>
                <p className="opacity-60">© {new Date().getFullYear()}</p>
            </div>
        </footer>
    );
}
