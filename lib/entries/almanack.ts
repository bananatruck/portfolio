import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "Almanack is a social logging app for film, television, anime, manga and books. Each entry can be logged, rated, reviewed, collected into lists and followed by other people.",
    "Three catalogues sit behind one provider interface: TMDB for film and television, AniList for anime and manga, and Open Library for books. Each provider implements src/lib/providers/types.ts and registers in src/lib/providers/index.ts, so adding a fourth source means writing one file and one registration.",
    "It is built with Next.js, better-auth, Drizzle ORM on Postgres, Zod and Tailwind CSS. It is in development: the landing page is deployed and the app itself is not hosted yet.",
    { src: "/story/almanack-landing.webp", alt: "The Almanack landing page with a mock-up card titled Your media year", caption: "The landing page. The card is a mock-up.", width: 1280, height: 800 }
];

export default entry;
