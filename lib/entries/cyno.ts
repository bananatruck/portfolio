import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "Cyno answers what you can see tonight. Give it a latitude, longitude and date and it returns a ranked list of objects with the reasoning for every rank, a sky chart and a night timeline.",
    "Positions come from astronomy-engine, and stars and Messier objects come from published catalogs. The night runs from local noon to local noon, sampled every 10 minutes, and an object counts as visible when it is at least 10 degrees up and the Sun is below -0.833 degrees.",
    "A visibility score adds six factors: altitude, brightness, moon, duration, darkness and clouds. Altitude is worth up to 30 points, brightness up to 35 and duration up to 20.",
    { src: "/story/cyno-ranking-reasoning.webp", alt: "The top-ranked star opened to show six factor cards, each with its points and a sentence of explanation", caption: "One rank, explained.", width: 1280, height: 800 },
    "It runs in the browser with no keys and no server. The cloud forecast from Open-Meteo is optional, and the engine tests hold sunrise and sunset to within a minute of USNO times and planet positions to 0.1 degree of JPL Horizons. It is the first milestone of a larger astronomy assistant.",
];

export default entry;
