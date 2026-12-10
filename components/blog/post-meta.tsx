import { formatPostDate, type Post } from "@/lib/posts";

export function PostTags({ tags }: { tags: string[] }) {
    if (tags.length === 0) return null;
    return (
        <ul className="flex flex-wrap gap-1.5" aria-label="Tags">
            {tags.map((tag) => (
                <li
                    key={tag}
                    className="font-mono text-[10px] font-bold uppercase tracking-widest px-1.5 py-0.5 border border-foreground/40 text-foreground/70"
                >
                    #{tag}
                </li>
            ))}
        </ul>
    );
}

export function DraftBadge() {
    return (
        <span className="font-mono text-[10px] font-bold uppercase tracking-widest px-1.5 py-0.5 border border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            Draft
        </span>
    );
}

export function PostMeta({ post, dateStyle = "short" }: { post: Post; dateStyle?: "short" | "long" }) {
    return (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] font-bold uppercase tracking-widest text-foreground/60">
            <time dateTime={post.date}>{formatPostDate(post.date, dateStyle)}</time>
            <span aria-hidden>/</span>
            <span>{post.readingMinutes} min read</span>
            {post.draft ? <DraftBadge /> : null}
        </div>
    );
}
