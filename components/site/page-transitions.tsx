"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

/**
 * Pages that travel. Every same-site link click runs inside a View Transition: elements marked
 * with `data-vt="<name>"` that are on screen before and after the navigation move from one place
 * to the other, and everything else crossfades. Names are set only for the length of a
 * transition and only on visible elements, so a name is never duplicated and nothing flies in
 * from off screen. Browsers without the API, and reduced motion, navigate exactly as before.
 */

type ViewTransition = { finished: Promise<void>; ready: Promise<void> };
type StartViewTransition = (update: () => Promise<void>) => ViewTransition;

const SECTIONS: Record<string, string> = { "#projects": "vt-projects", "#research": "vt-research", "#blog": "vt-blog" };

/** The name of the heading a link leads to, so the link (or its title) can travel into it. */
function destinationName(url: URL): string | undefined {
    const parts = url.pathname.replace(/\/+$/, "").split("/").filter(Boolean);
    if (parts.length === 0) return SECTIONS[url.hash];
    if (parts.length === 1 && ["projects", "blog", "story", "research"].includes(parts[0])) return `vt-${parts[0]}`;
    if (parts.length === 2 && parts[0] === "projects") return `vt-title-${parts[1]}`;
    if (parts.length === 2 && parts[0] === "blog") return `vt-post-${parts[1]}`;
    return undefined;
}

function onScreen(el: HTMLElement): boolean {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.bottom > 0 && r.right > 0 && r.top < window.innerHeight && r.left < window.innerWidth;
}

/** Name every visible marked element, first one wins. Returns the names in use. */
function nameVisible(named: HTMLElement[]): Set<string> {
    const used = new Set<string>();
    document.querySelectorAll<HTMLElement>("[data-vt]").forEach((el) => {
        const name = el.dataset.vt;
        if (!name || used.has(name) || !onScreen(el)) return;
        el.style.viewTransitionName = name;
        used.add(name);
        named.push(el);
    });
    return used;
}

function clearNames(named: HTMLElement[]) {
    named.forEach((el) => (el.style.viewTransitionName = ""));
    named.length = 0;
}

/** Inside a clicked link, the part that should travel: a marked title, a heading, or the link itself. */
function sourceFor(link: HTMLAnchorElement): HTMLElement {
    return link.querySelector<HTMLElement>("[data-vt-source], h1, h2, h3, .font-display") ?? link;
}

export function PageTransitions() {
    const router = useRouter();
    const pathname = usePathname();
    const pending = useRef<(() => void) | null>(null);
    const named = useRef<HTMLElement[]>([]);

    // The new route has rendered (and scrolled): name what is visible now and let the browser take its picture.
    useEffect(() => {
        const done = pending.current;
        if (!done) return;
        pending.current = null;
        clearNames(named.current);
        nameVisible(named.current);
        done();
    }, [pathname]);

    useEffect(() => {
        const start = (document as Document & { startViewTransition?: StartViewTransition }).startViewTransition?.bind(document);
        if (!start) return;
        const still = window.matchMedia("(prefers-reduced-motion: reduce)");

        const internal = (e: Event): { link: HTMLAnchorElement; url: URL } | undefined => {
            const link = (e.target as Element | null)?.closest?.("a[href]");
            if (!(link instanceof HTMLAnchorElement)) return undefined;
            if ((link.target && link.target !== "_self") || link.hasAttribute("download") || link.closest("[data-no-transition]")) return undefined;
            const url = new URL(link.href, location.href);
            if (url.origin !== location.origin) return undefined;
            // KESH_OS and files are separate documents; the browser handles those.
            if (url.pathname === "/os" || url.pathname.startsWith("/os/") || /\.[a-z0-9]+$/i.test(url.pathname)) return undefined;
            return { link, url };
        };

        const onClick = (e: MouseEvent) => {
            if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || still.matches) return;
            const hit = internal(e);
            if (!hit) return;
            const { link, url } = hit;
            // Same page, only a different #section: an ordinary scroll, not a navigation.
            if (url.pathname === location.pathname && url.search === location.search) return;

            e.preventDefault();
            const href = url.pathname + url.search + url.hash;

            // The old page: what is visible keeps its name, and the clicked link travels into the
            // heading it leads to when nothing else on screen already carries that name.
            clearNames(named.current);
            const used = nameVisible(named.current);
            const target = destinationName(url);
            if (target && !used.has(target)) {
                const source = sourceFor(link);
                if (onScreen(source) && source.getClientRects().length === 1) {
                    source.style.viewTransitionName = target;
                    named.current.push(source);
                }
            }

            const transition = start(
                () =>
                    new Promise<void>((resolve) => {
                        let settled = false;
                        const finish = () => {
                            if (settled) return;
                            settled = true;
                            resolve();
                        };
                        pending.current = finish;
                        // A slow network must never hold the old page frozen for long.
                        window.setTimeout(() => {
                            if (pending.current === finish) pending.current = null;
                            clearNames(named.current);
                            finish();
                        }, 2500);
                        router.push(href);
                    }),
            );
            transition.ready.catch(() => {});
            transition.finished.catch(() => {}).finally(() => clearNames(named.current));
        };

        // Fetch a page as soon as the pointer rests on a link to it, so the transition rarely waits.
        const onOver = (e: PointerEvent) => {
            const hit = internal(e);
            if (hit && hit.url.pathname !== location.pathname) router.prefetch(hit.url.pathname);
        };

        window.addEventListener("click", onClick, true);
        window.addEventListener("pointerover", onOver, { passive: true });
        return () => {
            window.removeEventListener("click", onClick, true);
            window.removeEventListener("pointerover", onOver);
        };
    }, [router]);

    return null;
}
