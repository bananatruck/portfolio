import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "Nijello is a bot for the Cal Hacks 13.0 ScrabbleBot arena, where six bots bid coins in sealed-bid auctions for letter tiles and race to spell high-scoring words. We built it at the hackathon next to Luyten, and it reached 1st on the SpacetimeDB ScrabbleBot ladder.",
    "On October 24 it had won 34% of 99 matches, where a random seat at a six-bot table wins 17%.",
    "Its 48 strategy weights were evolved with CMA-ES over about 17 million simulated matches on one NVIDIA DGX Spark. A full match takes 1 to 3 ms, which is what made that many matches fit in one night.",
    "The simulator was checked against reality. Replaying Nijello's real matches in it predicted 99% wins where the live arena said 31%, so every opponent's bidding was profiled before training continued.",
    "In play, a dictionary trie finds the best words and an endgame look-ahead plays the match out for each candidate bid. On replays of 67 real matches, the look-ahead raised the win rate from 63.4% to 69.8%.",
    "A decision takes 0.2 ms at the median, in an auction that lasts 1,000 ms.",
    "A release script replays live matches with the current and the candidate parameters. It swaps the live bot only when the candidate wins by more than two standard errors, and only between matches.",
];

export default entry;
