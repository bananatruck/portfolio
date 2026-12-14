import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "Make the Transfer is a bus-to-train planner for people who keep missing the train by two minutes. A bus due four minutes before the train looks fine on paper, until the three minute walk to the platform is counted.",
    "For every bus of the day it adds your walk to the arrival time, finds the train it meets and the spare minutes, and recommends the latest bus that still leaves your margin. It also names the bus that only looks fine.",
    "It reads real GTFS zips in the browser and can merge a bus agency's feed with a train agency's. With the SamTrans and Caltrain feeds, for route 296 to the 8:03 am train, it said to take the 6:45 am bus, not the 7:00 am, which reaches the platform 1 minute before the train.",
    "Timetables write a train 25 minutes after midnight as 24:25, so every time becomes a real moment before anything is compared. What the reader cannot handle correctly, such as headway-based trips, is left out with a note rather than guessed.",
    "I built it for the Peninsula Innovation Hackathon. The chosen trip exports to any calendar as an .ics file with a reminder 10 minutes before the bus."
];

export default entry;
