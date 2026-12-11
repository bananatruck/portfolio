import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "DocWeave is a documentation crawler written in Go, for watching public docs sites for changes without hammering them. It honors robots.txt, identifies itself and rejects private-network targets by default. Several workers share one PostgreSQL database and one crawl rate.",
    "A checked-in benchmark crawls 1,000 pages of one host with 2 containers of 2 goroutines each: 1,000 saved, no fetch errors, 99.908 seconds, 10.01 pages a second, held there on purpose by a 100 ms host delay. The 95th percentile work item took 394 ms.",
    "Workers lease URLs with SKIP LOCKED, which gives at-least-once delivery without a separate queue. A shared host_limits table enforces crawl delays, so adding replicas does not multiply the request rate. Content hashes keep every version of a page.",
    "diagram",
    "Crawls start and recrawl through an HTTP API, with live progress over server-sent events.",
    { src: "/story/docweave-api.webp", alt: "A POST request to /api/v1/crawls with a root URL, allowed hosts, max depth and crawl delay", caption: "Starting a crawl.", width: 1280, height: 800 },
];

export default entry;
