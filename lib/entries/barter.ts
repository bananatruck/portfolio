import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "Barter is a social trading app. You sign up, post items with photos, scroll an infinite feed, search, save posts and edit your profile.",
    { src: "/story/barter-hero.webp", alt: "The Barter demo landing page: the headline Good things deserve another life beside a phone-width feed of item cards and a Share an item button", caption: "The demo's landing page.", width: 1280, height: 800 },
    "It is React 18 and TypeScript on Vite 7, with TanStack Query for server state. Appwrite handles auth, the database and file storage.",
    "The README has a security write-up. Variables prefixed with VITE_ are public, so access control has to live in the Appwrite permissions and not in the client.",
];

export default entry;
