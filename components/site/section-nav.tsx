"use client";

import { useActiveSection } from "./use-active-section";

type Item = { id: string; label: string };

/** The big section list in the rail. A bar slides to whichever section is on screen. */
export function SectionNav({ items }: { items: Item[] }) {
    const active = useActiveSection(items.map((i) => i.id));
    const index = Math.max(0, items.findIndex((i) => i.id === active));

    return (
        <nav aria-label="Sections" className="relative pl-5">
            <span
                aria-hidden
                className="absolute left-0 top-0 h-11 w-[3px] bg-foreground transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                style={{ transform: `translateY(${index * 2.75}rem)` }}
            />
            <ul>
                {items.map((item) => {
                    const on = item.id === active;
                    return (
                        <li key={item.id} className="h-11">
                            <a
                                href={`#${item.id}`}
                                aria-current={on ? "true" : undefined}
                                className={`flex h-full items-center font-display text-[1.65rem] font-bold uppercase leading-none tracking-tight transition-colors duration-300 motion-reduce:transition-none ${on ? "text-foreground" : "text-foreground/25 hover:underline decoration-2 underline-offset-4"}`}
                            >
                                {item.label}
                            </a>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}

/** The quieter list on long pages: "On this page". */
export function OnThisPage({ items }: { items: Item[] }) {
    const active = useActiveSection(items.map((i) => i.id));

    return (
        <nav aria-label="On this page" className="font-mono text-xs">
            <p className="mb-3 text-foreground/50">on this page</p>
            <ul className="space-y-2 border-l border-foreground/20">
                {items.map((item) => {
                    const on = item.id === active;
                    return (
                        <li key={item.id}>
                            <a
                                href={`#${item.id}`}
                                aria-current={on ? "true" : undefined}
                                className={`-ml-px block border-l-2 py-0.5 pl-3 leading-snug transition-colors duration-200 ${on ? "border-foreground font-bold text-foreground" : "border-transparent text-foreground/40 hover:underline underline-offset-4"}`}
                            >
                                {item.label}
                            </a>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
