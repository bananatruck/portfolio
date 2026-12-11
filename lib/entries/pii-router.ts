import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "PII Router lets you use a strong cloud model on text full of personal data without handing the data over. Gemini Nano finds and removes names, emails, phone numbers and card numbers on the device, only the redacted text goes to Gemini in the cloud, and the real values are put back into the answer on the device.",
    "A pattern detector with no model marks emails, phone numbers, card numbers, IBANs, SSNs and IP addresses, and Gemini Nano finds names and addresses. The placeholder vault lives only in page memory, and an egress guard re-scans the exact outbound payload before anything is sent.",
    "diagram",
    "The demo is simulated, and the README says the real Firebase path has not been run against a live project or a downloaded Gemini Nano. It still shows the whole flow.",
    { src: "/story/pii-router-cloud-run.webp", alt: "The PII Router demo after running a sample email: the original text with values marked, the in-memory vault and the redacted payload sent to the cloud", caption: "The sample email, routed automatically.", width: 1280, height: 800 },
    "If local detection is unavailable, nothing is sent.",
    { src: "/story/pii-router-blocked.webp", alt: "The demo with Gemini Nano switched off: a Blocked banner and a cloud column that reads Nothing was sent", caption: "With Gemini Nano unavailable.", width: 1280, height: 800 },
    "I built it for #BuildHybridAI 2026. Before publishing, a second model reviewed the code with one job, to make a personal value reach the cloud, and found four real problems, all fixed with tests. The privacy tests run 28 synthetic inputs and check the exact string the cloud model received.",
];

export default entry;
