import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "DocWeave is a documentation crawler written in Go, for watching public docs sites for changes without hammering them. Stateless workers coordinate through a PostgreSQL frontier. It honors robots.txt, identifies itself and rejects private-network targets by default.",
    { src: "/story/docweave-hero.webp", alt: "The DocWeave landing page: the headline Crawl docs, Keep their history, and a diagram of four workers around a PostgreSQL box", caption: "The project's landing page.", width: 1280, height: 800 },
    "Workers lease URLs with SKIP LOCKED, which gives at-least-once delivery without a separate queue. A shared host_limits table enforces crawl delays, so adding replicas does not multiply the request rate. Content hashes keep every version of a page.",
    "diagram",
    "Crawls start and recrawl through an HTTP API, with JSON logs, Prometheus metrics, a Grafana dashboard and live progress over server-sent events.",
    { src: "/story/docweave-api.webp", alt: "A POST request to /api/v1/crawls with a root URL, allowed hosts, max depth and crawl delay", caption: "Starting a crawl.", width: 1280, height: 800 },
    "The checked-in benchmark is a 1,000-page crawl of one host. It saved all 1,000 pages with no fetch errors in 99.908 seconds, 10.01 pages a second, held there on purpose by a 100 ms host delay.",
];

export default entry;
