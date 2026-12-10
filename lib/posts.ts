/**
 * The blog index. Every post on /blog is listed here.
 *
 * Two kinds of post:
 * - Template posts carry a `body` of typed blocks and are rendered by
 *   app/blog/[slug]/page.tsx through components/blog/post-body.tsx.
 * - Hand-built posts have their own folder under app/blog/<slug>/ and no
 *   `body`. They are only listed here; the static folder route wins over
 *   [slug], so the index links straight to it.
 *
 * `external: true` marks a post that lives on another site; set `url` to it.
 * `draft: true` hides a post from the index in production, but its page can
 * still be opened by URL (and is marked noindex) so it can be previewed.
 */

export type PostBlock =
    | { type: "p"; text: string }
    | { type: "h2"; text: string }
    | { type: "quote"; text: string; cite?: string }
    | { type: "code"; code: string; lang?: string; caption?: string }
    | { type: "image"; src: string; alt: string; width: number; height: number; caption?: string }
    | { type: "list"; items: string[]; ordered?: boolean };

export type Post = {
    slug: string;
    title: string;
    summary: string;
    /** ISO date, YYYY-MM-DD */
    date: string;
    tags: string[];
    readingMinutes: number;
    draft?: boolean;
    external?: boolean;
    /** Only for external posts: where the post lives. */
    url?: string;
    /** Only for template posts. Inline `code` and [links](https://...) work in text. */
    body?: PostBlock[];
};

const POSTS: Post[] = [
    {
        slug: "pokemon-rom-hacks",
        title: "Pokemon ROM Hacks",
        summary:
            "How a five-year-old with no console and a decrepit Android phone found Pokemon ROM hacks, and the thirteen that are still my favourites.",
        date: "2026-10-13",
        tags: ["games", "emulation", "pokemon"],
        readingMinutes: 8,
        external: false,
    },
    {
        slug: "hello-world",
        title: "Hello, world",
        summary: "A placeholder post that shows how a post on this blog is laid out.",
        date: "2026-12-10",
        tags: ["meta"],
        readingMinutes: 1,
        draft: true,
        body: [
            {
                type: "p",
                text: "This is where longer notes will go: write-ups of projects, things I learned while building them, and the odd list like the one on ROM hacks.",
            },
            {
                type: "p",
                text: "This one is a draft. Drafts only show up in the list while the site runs locally, but the page itself can still be opened by its URL to check the layout.",
            },
            { type: "h2", text: "How a post is written" },
            {
                type: "p",
                text: "Each post is a list of typed blocks in `lib/posts.ts`. A code block looks like this:",
            },
            {
                type: "code",
                lang: "ts",
                code: `{
    type: "code",
    lang: "ts",
    code: 'console.log("hello, world");',
}`,
            },
        ],
    },
];

const byDateDesc = (a: Post, b: Post) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug));

/** Drafts are hidden from listings in production builds only. */
export function isHidden(post: Post): boolean {
    return Boolean(post.draft) && process.env.NODE_ENV === "production";
}

/** Posts shown on /blog, newest first. */
export function getPosts(): Post[] {
    return POSTS.filter((post) => !isHidden(post)).sort(byDateDesc);
}

/** Any post by slug, drafts included. */
export function getPost(slug: string): Post | undefined {
    return POSTS.find((post) => post.slug === slug);
}

/** Posts rendered by the app/blog/[slug] template. */
export function getTemplatePosts(): Post[] {
    return POSTS.filter((post) => !post.external && Array.isArray(post.body));
}

export function postHref(post: Post): string {
    return post.external && post.url ? post.url : `/blog/${post.slug}`;
}

/** Newer and older neighbours of a post in the listing. A draft opened by URL sits in the list too. */
export function getNeighbours(slug: string): { newer?: Post; older?: Post } {
    const list = POSTS.filter((post) => post.slug === slug || !isHidden(post)).sort(byDateDesc);
    const index = list.findIndex((post) => post.slug === slug);
    if (index === -1) return {};
    return { newer: list[index - 1], older: list[index + 1] };
}

export function formatPostDate(date: string, style: "short" | "long" = "short"): string {
    if (style === "short") return date;
    const parsed = new Date(`${date}T00:00:00Z`);
    return new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC",
    }).format(parsed);
}
