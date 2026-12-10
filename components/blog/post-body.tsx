import Image from "next/image";
import type { ReactNode } from "react";
import type { PostBlock } from "@/lib/posts";

// Inline markup inside block text: `code` and [label](href). Nothing else.
const INLINE = /(`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g;

function renderInline(text: string): ReactNode[] {
    return text.split(INLINE).map((part, i) => {
        if (part.startsWith("`") && part.endsWith("`") && part.length > 1) {
            return (
                <code key={i} className="font-mono text-[0.85em] px-1 py-0.5 border border-foreground/30 bg-foreground/5">
                    {part.slice(1, -1)}
                </code>
            );
        }
        const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
        if (link) {
            const [, label, href] = link;
            const external = /^https?:\/\//.test(href);
            return (
                <a
                    key={i}
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="underline decoration-2 underline-offset-4 decoration-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400"
                >
                    {label}
                </a>
            );
        }
        return part;
    });
}

export function slugifyHeading(text: string): string {
    return text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

function Block({ block }: { block: PostBlock }) {
    switch (block.type) {
        case "p":
            return <p>{renderInline(block.text)}</p>;

        case "h2":
            return (
                <h2
                    id={slugifyHeading(block.text)}
                    className="scroll-mt-24 pt-6 pb-2 border-b-2 border-foreground text-xl sm:text-2xl font-black font-display uppercase tracking-widest text-foreground"
                >
                    <span className="text-emerald-500 mr-2" aria-hidden>
                        #
                    </span>
                    {block.text}
                </h2>
            );

        case "quote":
            return (
                <blockquote className="border-l-4 border-foreground pl-4 sm:pl-5 italic text-foreground">
                    <p>{renderInline(block.text)}</p>
                    {block.cite ? (
                        <footer className="mt-2 not-italic font-mono text-[11px] font-bold uppercase tracking-widest text-foreground/60">
                            {block.cite}
                        </footer>
                    ) : null}
                </blockquote>
            );

        case "code":
            return (
                <figure className="border border-foreground bg-background shadow-[3px_3px_0px_0px_hsl(var(--foreground))]">
                    <div className="flex items-center justify-between px-3 py-1.5 border-b border-foreground font-mono text-[10px] font-bold uppercase tracking-widest select-none">
                        <span className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden />
                            {block.lang ?? "text"}
                        </span>
                        {block.caption ? <span className="text-foreground/60 normal-case tracking-normal">{block.caption}</span> : null}
                    </div>
                    <pre className="overflow-x-auto p-4 font-mono text-xs sm:text-sm leading-relaxed text-foreground">
                        <code>{block.code}</code>
                    </pre>
                </figure>
            );

        case "image":
            return (
                <figure>
                    <div className="border border-foreground bg-foreground/5 shadow-[3px_3px_0px_0px_hsl(var(--foreground))] overflow-hidden">
                        <Image
                            src={block.src}
                            alt={block.alt}
                            width={block.width}
                            height={block.height}
                            loading="lazy"
                            sizes="(max-width: 768px) 100vw, 680px"
                            className="w-full h-auto"
                        />
                    </div>
                    {block.caption ? (
                        <figcaption className="mt-2 font-mono text-[11px] text-foreground/60">{block.caption}</figcaption>
                    ) : null}
                </figure>
            );

        case "list": {
            const ListTag = block.ordered ? "ol" : "ul";
            return (
                <ListTag className={`pl-6 space-y-2 ${block.ordered ? "list-decimal" : "list-[square]"} marker:text-emerald-500`}>
                    {block.items.map((item, i) => (
                        <li key={i}>{renderInline(item)}</li>
                    ))}
                </ListTag>
            );
        }
    }
}

export function PostBody({ blocks }: { blocks: PostBlock[] }) {
    return (
        <div className="max-w-[68ch] space-y-5 font-read text-base sm:text-[17px] leading-relaxed text-foreground/85">
            {blocks.map((block, i) => (
                <Block key={i} block={block} />
            ))}
        </div>
    );
}
