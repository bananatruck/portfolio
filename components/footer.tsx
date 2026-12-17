import { identity } from "@/lib/profile";

/**
 * Summits. A mountain range in ink runs along the bottom of the page and four of its peaks are named:
 * email, GitHub, LinkedIn and the year. The labels keep an even rhythm on one line; the mountains under
 * them do not. The drawing is original (scripts/footer-ridge.py) and is used as a mask, so it is always
 * the footer's own ink. See .summits in globals.css.
 */
export function Footer() {
    return (
        <footer className="site-footer relative w-full overflow-hidden">
            <div aria-hidden className="site-footer-dots absolute inset-0" />
            <div className="summits">
                <div aria-hidden className="summits-range" />
                <ul>
                    <li><a href={`mailto:${identity.email}`} title={identity.email}>email</a></li>
                    <li><a href={identity.github} target="_blank" rel="noopener noreferrer">github</a></li>
                    <li><a href={identity.linkedin} target="_blank" rel="noopener noreferrer">linkedin</a></li>
                    <li><span>{new Date().getFullYear()}</span></li>
                </ul>
            </div>
        </footer>
    );
}
