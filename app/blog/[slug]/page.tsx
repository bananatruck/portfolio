import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PostBody } from "@/components/blog/post-body";
import { PostMeta, PostTags } from "@/components/blog/post-meta";
import { getNeighbours, getPost, getTemplatePosts, postHref, type Post } from "@/lib/posts";

type Params = { params: { slug: string } };

// Only the posts listed in lib/posts.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
    return getTemplatePosts().map((post) => ({ slug: post.slug }));
}

function findTemplatePost(slug: string): Post | undefined {
    const post = getPost(slug);
    return post && !post.external && post.body ? post : undefined;
}

export function generateMetadata({ params }: Params): Metadata {
    const post = findTemplatePost(params.slug);
    if (!post) return { title: "Not found - Kesh" };

    return {
        title: `${post.title} - Kesh`,
        description: post.summary,
        ...(post.draft ? { robots: { index: false, follow: false } } : {}),
        openGraph: {
            type: "article",
            title: post.title,
            description: post.summary,
            publishedTime: post.date,
            tags: post.tags,
        },
    };
}

function NeighbourLink({ post, direction }: { post?: Post; direction: "newer" | "older" }) {
    if (!post) return <div className="hidden sm:block" />;
    const older = direction === "older";
    return (
        <Link
            href={postHref(post)}
            {...(post.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={`group block border border-foreground p-4 bg-background shadow-[2px_2px_0px_0px_hsl(var(--foreground))] hover:shadow-[4px_4px_0px_0px_hsl(var(--foreground))] hover:-translate-y-0.5 transition-all ${older ? "sm:text-right" : ""}`}
        >
            <span className={`flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-foreground/60 mb-1.5 ${older ? "sm:justify-end" : ""}`}>
                {older ? null : <ArrowLeft className="w-3 h-3" />}
                {older ? "Older" : "Newer"}
                {older ? <ArrowRight className="w-3 h-3" /> : null}
            </span>
            <span className="block font-display font-bold uppercase tracking-wide leading-tight group-hover:underline decoration-2 underline-offset-4">
                {post.title}
            </span>
        </Link>
    );
}

export default function BlogPostPage({ params }: Params) {
    const post = findTemplatePost(params.slug);
    if (!post || !post.body) notFound();

    const { newer, older } = getNeighbours(post.slug);

    return (
        <article className="pt-24 pb-20 sm:pt-28 bg-background text-foreground">
            <div className="max-w-3xl mx-auto px-4 sm:px-6">
                <Link
                    href="/blog"
                    className="inline-flex items-center gap-2 mb-8 font-mono text-xs font-bold uppercase tracking-widest hover:underline decoration-2 underline-offset-4"
                >
                    <ArrowLeft className="w-3.5 h-3.5" /> All notes
                </Link>

                <header className="border border-foreground bg-background p-5 sm:p-8 shadow-[4px_4px_0px_0px_hsl(var(--foreground))] mb-10 sm:mb-12">
                    <p className="font-mono text-[11px] font-bold text-foreground/60 mb-3 break-all">
                        <span className="text-current">~/blog</span>/{post.slug}
                    </p>
                    <p className="mb-2 font-mono text-xs text-foreground/50">~/blog</p>
                    <h1 className="font-display text-5xl font-bold uppercase leading-none tracking-tighter sm:text-6xl mb-4 break-words">
                        {post.title}
                    </h1>
                    <p className="font-read text-sm sm:text-base leading-relaxed text-foreground/80 mb-5">{post.summary}</p>
                    <div className="flex flex-col gap-3">
                        <PostMeta post={post} dateStyle="long" />
                        <PostTags tags={post.tags} />
                    </div>
                </header>

                <PostBody blocks={post.body} />

                {newer || older ? (
                    <nav aria-label="More notes" className="mt-16 pt-6 border-t-2 border-foreground grid gap-3 sm:grid-cols-2">
                        <NeighbourLink post={newer} direction="newer" />
                        <NeighbourLink post={older} direction="older" />
                    </nav>
                ) : null}
            </div>
        </article>
    );
}
