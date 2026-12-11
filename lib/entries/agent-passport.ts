import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "Agent Passport is a small TypeScript library, web component and CLI for sites that link to partner AI agent networks. A partner can change its instructions after a site has reviewed them. Every later visitor then runs the new version under the first site's name.",
    "The publisher pins the version they reviewed in passports.json. In each visitor's browser, Agent Passport fetches the live partner, computes the prompt each agent would get and compares it with the pin. The result is one of four stamps: Verified, Unreviewed, Changed or Refused.",
    "The demo ships a test case for the Refused stamp: a partner with hidden text and a duplicate agent name. The Inspector decodes the hidden text and refuses to load the agents.",
    { src: "/story/agent-passport-refused.webp", alt: "The Inspect a partner section showing a decoded hidden-text warning and a Refused stamp", caption: "A partner with hidden text and a duplicate agent name, refused.", width: 1280, height: 800 },
    "I built it in one night for the Open Agentic Web Challenge, then deployed it. Three outside reviews tried to get hostile networks stamped as trusted, and what worked became failing tests that were then fixed. One gap was that the reference runtime keeps only the last of two agents with the same name, so the guard closes it. Every attempt is listed in docs/REDTEAM.md.",
    "The suite is 284 unit and integration tests.",
];

export default entry;
