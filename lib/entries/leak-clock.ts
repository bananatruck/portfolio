import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "Leak Clock is for a renter whose water bill jumped while nothing at home changed. Read the meter, use no water for two hours, read it again, and the app turns the two numbers into gallons a year with every line of the arithmetic on screen.",
    "A reading can be off by one step on the dial, so a leak is reported only when the meter moved more than one step. Otherwise it says the leak is too small for this meter to show, and how much smaller a leak an 8-hour wait would show.",
    "For the sample readings it works out 13.2 gallons a day, about 4,800 gallons a year, somewhere between 4,400 and 5,300. It then orders the toilet dye test and the drip counts by published typical leak sizes, and a second test after the repair shows how much less the meter counts.",
    "Every reference figure is quoted from the EPA, the USGS or WSSC Water with its link and the date it was read. One button copies the worked sum to send to a landlord.",
    "I built it for Green Shift Hacks. 87 unit tests and 63 browser checks pass."
];

export default entry;
