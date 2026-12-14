import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "Datasheet Desk checks a CSV file before you train a model on it. Drop the file into a browser tab and it makes the checks a careful reviewer would: label leakage, train and test contamination, and the basics that break models quietly.",
    "The models are written from scratch in TypeScript with no library. For each column a logistic regression tries to predict the target from that column alone, scored by out-of-fold AUC, and a column that separates the classes almost perfectly is the leakage signal. When the file has its own split column, another model tries to tell test rows from training rows.",
    "On the leaky sample it finds 4 problems and 9 warnings, among them a column that is filled in only after a customer churns, with held-out accuracy 0.998 on its own. On the shifted split sample, adversarial validation tells the test rows apart with an out-of-fold AUC of 1.00 and names the columns that give them away.",
    "Every finding leads with its measured value, its method and the rows behind it, and the page writes a datasheet for the file as Markdown. The file never leaves the tab.",
    "I built it for the AI OpenBuild hackathon. It measures leakage one column at a time, so leakage that needs two columns together is not found."
];

export default entry;
