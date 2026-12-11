import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "Nijello is a bot for the Cal Hacks 13.0 ScrabbleBot arena, where six bots bid coins in sealed-bid auctions for letter tiles and race to spell high-scoring words. We built it at the hackathon next to Luyten, and it reached 1st on the SpacetimeDB ScrabbleBot ladder.",
    "Its 48 strategy weights were evolved with CMA-ES over about 17 million simulated matches on one NVIDIA DGX Spark. A full match takes 1 to 3 ms, which is what made that many matches fit in one night.",
    "In play, a dictionary trie finds the best words and an endgame look-ahead plays the match out for each candidate bid. A decision takes 0.2 ms at the median, in an auction that lasts 1,000 ms.",
    "A release script replays live matches with the current and the candidate parameters. It swaps the live bot only when the candidate wins by more than two standard errors, and only between matches.",
];

export default entry;
