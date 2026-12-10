"use client";

import { useEffect, useState } from "react";

/** Which of the given section ids is currently being read. */
export function useActiveSection(ids: string[]): string {
    const [active, setActive] = useState(ids[0] ?? "");
    const key = ids.join("|");

    useEffect(() => {
        const list = key.split("|").filter(Boolean);
        const pick = () => {
            // The last section whose top has passed a line 35% down the viewport.
            const line = window.innerHeight * 0.35;
            let current = list[0] ?? "";
            for (const id of list) {
                const el = document.getElementById(id);
                if (el && el.getBoundingClientRect().top <= line) current = id;
            }
            // At the very bottom the last section wins, even if it is short.
            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
                const last = [...list].reverse().find((id) => document.getElementById(id));
                if (last && last !== "elsewhere") current = last;
            }
            setActive(current);
        };
        let frame = 0;
        const onScroll = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(pick);
        };
        pick();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, [key]);

    return active;
}
