"use client";

import dynamic from "next/dynamic";

// Elsewhere is the informal half of the site. It is split into its own chunk so the professional
// part loads first; it sits below everything else, so the visitor never sees it arrive.
const AboutSection = dynamic(() => import("@/components/about-section").then((m) => ({ default: m.AboutSection })), {
    ssr: false,
    loading: () => <div className="h-[60vh]" />,
});

/** The last section of the home page. `/#elsewhere` lands on it. */
export function Elsewhere() {
    return (
        <section id="elsewhere" aria-label="Elsewhere" className="scroll-mt-14">
            <AboutSection />
        </section>
    );
}
