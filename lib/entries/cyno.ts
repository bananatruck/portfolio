import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "Cyno tells you what you can see tonight. Give it a latitude, longitude and date and it returns a ranked list of objects with the reasoning for every rank, a sky chart and a night timeline.",
    { src: "/story/cyno-tonight.webp", alt: "The Cyno main screen for Long Beach: a Go 99 verdict with the dark window, a dome sky chart with named stars and planets, a ranked target list headed by Capella, Mars and Jupiter, and a night timeline", caption: "Tonight in Long Beach.", width: 1280, height: 800 },
    "The engine tests hold sunrise and sunset to within a minute of USNO times and planet positions to 0.1 degree of JPL Horizons. It runs in the browser with no keys and no server, and the cloud forecast from Open-Meteo is optional.",
    "Positions come from astronomy-engine, and stars are the named ones brighter than magnitude 2.5, with Messier objects from published catalogs. The night runs from local noon to local noon, sampled every 10 minutes, and an object counts as visible when it is at least 10 degrees up and the Sun is below -0.833 degrees.",
    "A visibility score adds six factors: altitude, brightness, moon, duration, darkness and clouds. On the Long Beach default for 10 December 2026, Capella scores 99: altitude plus 30, brightness plus 35, moon 0, duration plus 20, darkness plus 15, clouds minus 1.",
    { src: "/story/cyno-ranking-reasoning.webp", alt: "The top-ranked star opened to show six factor cards, each with its points and a sentence of explanation", caption: "One rank, explained.", width: 1280, height: 800 }
];

export default entry;
