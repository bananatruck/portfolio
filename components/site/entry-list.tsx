import Link from "next/link";
import type { Entry } from "@/lib/profile";

/** Dated roles: experience and leadership share this shape. */
export function EntryList({ entries }: { entries: Entry[] }) {
    return (
        <ol className="divide-y divide-foreground/15">
            {entries.map((entry) => (
                <li key={`${entry.title}-${entry.org}`} className="grid gap-x-8 gap-y-1 py-6 first:pt-0 sm:grid-cols-[7.5rem_minmax(0,1fr)]">
                    <p className="pt-1 font-mono text-xs text-foreground/55">{entry.when}</p>
                    <div>
                        <h3 className="font-display text-lg font-bold leading-snug">{entry.title}</h3>
                        <p className="mt-0.5 font-mono text-xs text-foreground/60">{entry.org}</p>
                        <p className="mt-3 max-w-[62ch] font-read text-[0.95rem] leading-relaxed text-foreground/80">{entry.body}</p>
                        {entry.link && (
                            <Link href={entry.link.href} className="mt-3 inline-block font-mono text-xs font-bold underline decoration-foreground/40 underline-offset-4 hover:decoration-foreground">
                                {entry.link.label}
                            </Link>
                        )}
                    </div>
                </li>
            ))}
        </ol>
    );
}

/**
 * A section heading. Inner pages pass their path, the way a shell names an open folder;
 * the home page leaves it out and may pass a quiet link instead.
 */
export function SectionHeading({ title, path, id, children }: { title: string; path?: string; id?: string; children?: React.ReactNode }) {
    return (
        <div className="mb-8 flex items-end justify-between gap-4 border-b border-foreground pb-3">
            <h2 id={id} data-vt={id ? `vt-${id.replace(/-title$/, "")}` : undefined} className="w-fit font-display text-3xl font-bold uppercase leading-none tracking-tight sm:text-4xl">{title}</h2>
            {path && <span aria-hidden className="font-mono text-xs text-foreground/50">{path}</span>}
            {children}
        </div>
    );
}
