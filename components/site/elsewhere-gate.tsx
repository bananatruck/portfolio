"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

// Elsewhere is the informal half of the site, so none of it loads until you reach it.
const AboutSection = dynamic(() => import("@/components/about-section").then((m) => ({ default: m.AboutSection })), {
    ssr: false,
    loading: () => <div className="h-[60vh]" />,
});

/**
 * The professional site ends here. Scrolling past the line opens Elsewhere,
 * which spreads in from the top like ink.
 */
export function ElsewhereGate() {
    const [open, setOpen] = useState(false);
    const [animate, setAnimate] = useState(false);
    const line = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (window.location.hash === "#elsewhere") return setOpen(true);
        const onHash = () => { if (window.location.hash === "#elsewhere") setOpen(true); };
        window.addEventListener("hashchange", onHash);

        const el = line.current;
        const seen = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                setAnimate(true);
                setOpen(true);
            },
            { rootMargin: "0px 0px -35% 0px" },
        );
        if (el) seen.observe(el);
        return () => {
            window.removeEventListener("hashchange", onHash);
            seen.disconnect();
        };
    }, []);

    return (
        <section id="elsewhere" aria-label="Elsewhere" className="scroll-mt-14">
            {open ? (
                <div className={animate ? "unlock" : undefined}>
                    <AboutSection />
                </div>
            ) : (
                <div ref={line} className="border-t border-foreground">
                    <p className="mx-auto max-w-[66rem] px-5 py-24 font-mono text-xs text-foreground/50 sm:px-8 lg:px-14">end of the professional part</p>
                </div>
            )}
        </section>
    );
}
