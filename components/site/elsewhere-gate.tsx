"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

// Elsewhere is the informal half of the site, so none of it loads until it is opened.
const AboutSection = dynamic(() => import("@/components/about-section").then((m) => ({ default: m.AboutSection })), {
    ssr: false,
    loading: () => <div className="h-[60vh]" />,
});

const KEY = "elsewhereOpen";

/**
 * The professional site ends here. Elsewhere stays shut until the visitor
 * opens it, then spreads out from the button like ink.
 */
export function ElsewhereGate() {
    const [open, setOpen] = useState(false);
    const [origin, setOrigin] = useState<{ x: string; y: string } | null>(null);
    const section = useRef<HTMLElement>(null);

    useEffect(() => {
        const check = () => {
            let saved = false;
            try { saved = sessionStorage.getItem(KEY) === "1"; } catch { /* storage is optional */ }
            if (saved || window.location.hash === "#elsewhere") setOpen(true);
        };
        check();
        window.addEventListener("hashchange", check);
        return () => window.removeEventListener("hashchange", check);
    }, []);

    const unlock = (e: React.MouseEvent<HTMLButtonElement>) => {
        const box = section.current?.getBoundingClientRect();
        if (box) setOrigin({ x: `${e.clientX - box.left}px`, y: `${e.clientY - box.top}px` });
        try { sessionStorage.setItem(KEY, "1"); } catch { /* storage is optional */ }
        setOpen(true);
        requestAnimationFrame(() => section.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    };

    return (
        <section ref={section} id="elsewhere" aria-label="Elsewhere" className="scroll-mt-14">
            {open ? (
                <div className={origin ? "unlock" : undefined} style={origin ? ({ "--ux": origin.x, "--uy": origin.y } as React.CSSProperties) : undefined}>
                    <AboutSection />
                </div>
            ) : (
                <div className="border-t border-foreground">
                    <div className="mx-auto flex max-w-[66rem] flex-col items-start gap-6 px-5 py-16 sm:px-8 lg:px-14">
                        <p className="font-mono text-xs text-foreground/50">end of the professional part</p>
                        <h2 className="max-w-[24ch] font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
                            Elsewhere is everything that is not work.
                        </h2>
                        <p className="max-w-[56ch] font-read leading-relaxed text-foreground/75">
                            Manga, film, music, games and the path from a first snake game to here. It looks different on purpose.
                        </p>
                        <button type="button" onClick={unlock} className="ink-button">Open elsewhere</button>
                    </div>
                </div>
            )}
        </section>
    );
}
