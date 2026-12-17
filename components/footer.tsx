import { identity } from "@/lib/profile";

/**
 * A quiet strip: the email and the year, nothing else. It takes the colour of whatever sits
 * above it, the page or Elsewhere, so there is no edge (see .site-footer in globals.css).
 */
export function Footer() {
    return (
        <footer className="site-footer relative w-full overflow-hidden">
            <div aria-hidden className="site-footer-dots absolute inset-0" />
            <div className="relative mx-auto flex max-w-[70rem] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-8 font-mono text-[11px] sm:px-8">
                <a href={`mailto:${identity.email}`} className="opacity-60 underline-offset-4 hover:underline hover:opacity-100">
                    {identity.email}
                </a>
                <p className="opacity-60">© 2026</p>
            </div>
        </footer>
    );
}
