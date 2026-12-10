"use client";

import { useEffect, useState } from "react";

const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#$%&*+=<>/[]{}";
const WINDOW = 12;

/**
 * Text that resolves out of glyph noise once, left to right. The real text is
 * what the server sends and what screen readers get; the noise is only painted.
 * Text that is not solved yet keeps its space, so nothing below it moves.
 */
export function Decode({ text, duration = 1200, className }: { text: string; duration?: number; className?: string }) {
    // -1 means "not animating": show the plain text.
    const [solved, setSolved] = useState(-1);
    const [noise, setNoise] = useState("");

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let frame = 0;
        let timer: ReturnType<typeof setTimeout> | undefined;
        let running = false;
        const run = () => {
            if (running) return;
            running = true;
            const t0 = performance.now();
            const tick = (now: number) => {
                const p = Math.min(1, (now - t0) / duration);
                if (p >= 1) return setSolved(-1);
                const n = Math.floor(p * text.length);
                let out = "";
                for (const ch of text.slice(n, n + WINDOW)) out += ch === " " ? " " : GLYPHS[(Math.random() * GLYPHS.length) | 0];
                setSolved(n);
                setNoise(out);
                frame = requestAnimationFrame(tick);
            };
            frame = requestAnimationFrame(tick);
        };

        // Wait for the boot screen on a first visit; start at once after that.
        let booted = false;
        try { booted = !!sessionStorage.getItem("loadingDone"); } catch { /* storage is optional */ }
        if (booted) run();
        else {
            window.addEventListener("loadingComplete", run, { once: true });
            timer = setTimeout(run, 3200);
        }
        return () => {
            cancelAnimationFrame(frame);
            if (timer) clearTimeout(timer);
            window.removeEventListener("loadingComplete", run);
            setSolved(-1);
        };
    }, [text, duration]);

    if (solved < 0) return <span className={className}>{text}</span>;

    return (
        <span className={className}>
            <span className="sr-only">{text}</span>
            <span aria-hidden>
                {text.slice(0, solved)}
                <span className="opacity-50">{noise}</span>
                <span className="opacity-0">{text.slice(solved + WINDOW)}</span>
            </span>
        </span>
    );
}
