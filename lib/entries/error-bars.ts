import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "Error Bars is for a first-year physics student writing up a lab. You type the formula and your measurements with their uncertainties, and it writes out every partial-derivative term, adds them in quadrature and rounds the result to one or two significant figures.",
    "Next to that answer it runs a seeded Monte Carlo simulation of the same calculation, 100,000 draws by default. A stated rule of five checks says when the two disagree, because the formula is not close enough to a straight line over your uncertainties.",
    "Under it sit a recursive-descent parser, forward-mode automatic differentiation with dual numbers, and symbolic derivatives written the way a student would, shown only when they match the dual-number value.",
    "The tests reproduce published answers from lab handouts at Bucknell, UBC Okanagan and the University of Rochester. The Bucknell pendulum comes out at g = 9.77 ± 0.22 m/s², as the handout prints it.",
    "I built it for STEM For Tomorrow, in the Mathematics and Physics track. There is no server and no AI model in it: every number is arithmetic done in the browser."
];

export default entry;
