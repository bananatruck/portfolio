# Rules for this repository

## Project entries

These rules cover every project on the site: the data in `lib/projects.ts`, the written entries in `lib/stories.ts`, and the pages under `/projects`.

### Order
- Kesh's top work leads every list, in his order, and carries the star: the `TOP` list in `lib/projects.ts` (Luyten, DevFlow Agent, Barter, LaunchGuard, Nijello, Agent Passport). Change it only when he says so.
- Everything else is listed by how impressive and how complex it is, most first. Every entry carries a `complexity` score from 1 to 100 and the site sorts by it.
- Score a project on system depth, scale, tests and proof (awards, papers, live users). A new project gets a score that puts it where it ranks.
- The home page shows only the top work, with a quiet `more` link in the heading row that leads to `/projects`.

### Writing
- Write an entry as natural prose in short paragraphs. No section headings such as "The problem" or "How it works". It should not read like a hackathon submission form.
- Keep it minimal. One idea per paragraph, two or three sentences. If a paragraph explains what the reader can already see in the demo, the diagram or a photo, cut it.
- A photo or screenshot marks the start of a new point. Put it right after the paragraph it belongs to.
- Tell the story of building it where there is one: why it exists, what happened, what shipped, how it ended.
- First person, plain words, specific facts. Every number comes from the project's README or from Kesh.
- No em dashes or en dashes. Do not name teammates; say "a team of three".

### Images
- Inside an entry, use photos and screenshots as they are, in colour. Do not pixelate or dither them unless Kesh asks for it for that image.
- A project card's cover is black and white until the visitor hovers or focuses the card; then it turns to colour and the clip, if there is one, plays.
- The pixel portrait on the home page is the one deliberate exception.

### Diagrams
- A project with a real system design gets one interactive diagram in `lib/diagrams.ts`, placed in the entry with the `"diagram"` marker.

## Site design
- Paper and ink only: no colour accent. Elsewhere is the one section that breaks the rules on purpose.
- Sharp corners everywhere, including the cursor highlight.
- The footer is Summits: a mountain range in the footer's own ink, edge to edge, with email, GitHub, LinkedIn and the year standing over four of its peaks. The labels are evenly spaced on one line; the mountains are never uniform. `scripts/footer-ridge.py` draws it, and its summit positions must match `--x` and `--h` in `app/globals.css`.
- KESH_OS (`public/os`) is the exception to sharp corners: it is a macOS-inspired shell on a Linux desktop, with every icon drawn as a macOS-style folder in its own colour with one glyph pressed into the front (`public/os/icons.js`), a floating dock, and rounded widgets in ink, paper and the chosen accent. Its boot animation does not change. The icons are original drawings; never copy another system's icon artwork or logo.
- Hover states: text links underline, bordered controls fill with ink. Nothing else.
- A project card with a `clip` plays it in the cover slot on hover or focus and returns to the still on leave. Clips are real footage of the project, in colour, H.264 mp4 at 640 by 400, 5 to 8 seconds, silent, under 450 KB, in `public/project-previews/clips/`. No clip is better than a faked one.
- Top work carries the ink star tile on its cover, with the award label beside it.
- Kesh's name is set in Zen Antique (`font-name`), mixed case, no underline. It is the only place that face is used; headings and labels stay as they are.
- The cursor fills a small control exactly and takes its corners (round on round, square on square) with no outline of its own, so a hovered control never shows two borders.
- Dark theme by default, in matte black; the light theme is paper.
- Motion only answers the visitor: no loading screen, no text animation on load.
- Every same-site navigation runs in a view transition: shared covers, titles and headings travel, the rest crossfades. Give a new page's shared elements the same `view-transition-name` as the element that leads to it, and keep each name unique on a page.
- Control labels are one word.
- Section headings on the home page carry no path label. Inner pages keep theirs (`~/projects/luyten`), as if the folder were open.
- The site's address is https://keshavjindal.dev.

## Commits
- Plain imperative subject lines. No co-author lines and no mention of any AI tool in commits or files.
