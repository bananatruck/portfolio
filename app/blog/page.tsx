import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ArrowRight } from "lucide-react";
import { TerminalWindow } from "@/components/terminal-window";
import { DraftBadge, PostTags } from "@/components/blog/post-meta";
import { formatPostDate, getPosts, postHref } from "@/lib/posts";

export const metadata: Metadata = {
    title: "Blog - Kesh",
    description: "Notes by Kesh: longer write-ups on projects, tools and games.",
};

export default function BlogIndexPage() {
    const posts = getPosts();

    return (
        <section className="pt-24 pb-20 sm:pt-28 bg-background text-foreground">
            <div className="max-w-3xl mx-auto px-4 sm:px-6">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 mb-8 font-mono text-xs font-bold uppercase tracking-widest hover:underline decoration-2 underline-offset-4"
                >
                    <ArrowLeft className="w-3.5 h-3.5" /> Home
                </Link>

                <TerminalWindow title="~/blog" className="mb-10 [&>div:last-child]:p-5 sm:[&>div:last-child]:p-6">
                    <p className="text-xs text-foreground/60 mb-3">
                        <span className="text-current font-bold">kesh@site</span>:<span className="font-bold">~/blog</span>$ ls -t
                    </p>
                    <p className="mb-2 font-mono text-xs text-foreground/50">~/blog</p>
                    <h1 className="font-display text-5xl font-bold uppercase leading-none tracking-tighter sm:text-6xl mb-4 break-words">
                        Notes
                    </h1>
                    <p className="font-read text-sm sm:text-base leading-relaxed text-foreground/80">
                        Longer notes on projects, tools and games. Posted when there is something worth writing down.
                    </p>
                </TerminalWindow>

                {posts.length === 0 ? (
                    <p className="font-mono text-sm text-foreground/60">No posts yet.</p>
                ) : (
                    <ol className="border border-foreground bg-background shadow-[3px_3px_0px_0px_hsl(var(--foreground))] divide-y divide-foreground">
                        {posts.map((post) => {
                            const href = postHref(post);
                            const Arrow = post.external ? ArrowUpRight : ArrowRight;
                            return (
                                <li key={post.slug}>
                                    <Link
                                        href={href}
                                        {...(post.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                        className="group grid gap-2 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-6 p-4 sm:p-5 hover:bg-foreground/5 transition-colors"
                                    >
                                        <div className="flex items-center gap-2 sm:block">
                                            <time
                                                dateTime={post.date}
                                                className="font-mono text-[11px] font-bold uppercase tracking-widest text-foreground/60"
                                            >
                                                {formatPostDate(post.date)}
                                            </time>
                                            <span className="font-mono text-[11px] text-foreground/50 sm:block sm:mt-1">
                                                {post.readingMinutes} min
                                            </span>
                                        </div>
                                        <div className="min-w-0">
                                            <h2 className="flex items-start gap-2 font-display font-bold text-lg sm:text-xl uppercase tracking-wide leading-tight mb-1.5 group-hover:underline decoration-2 underline-offset-4">
                                                <span className="min-w-0">{post.title}</span>
                                                <Arrow className="w-4 h-4 mt-1 shrink-0 text-foreground/40 group-hover:opacity-70 transition-colors" />
                                            </h2>
                                            <p className="font-read text-sm leading-relaxed text-foreground/80 mb-3">{post.summary}</p>
                                            <div className="flex flex-wrap items-center gap-2">
                                                {post.draft ? <DraftBadge /> : null}
                                                <PostTags tags={post.tags} />
                                            </div>
                                        </div>
                                    </Link>
                                </li>
                            );
                        })}
                    </ol>
                )}
            </div>
        </section>
    );
}
