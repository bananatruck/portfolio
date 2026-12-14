import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "Flake Court puts a flaky test on trial. It reruns one test under controlled changes, one factor at a time and then all together, and convicts the factor that makes it fail, with the run counts and an exact significance test as evidence.",
    "It varies nine factors: the seed, the test order, the time zone, the locale, a faked clock, CPU load, parallel copies, a shared temporary directory and the network, which it cuts off with an unprivileged network namespace. A factor the machine cannot provide is reported as not tried, never as innocent.",
    "Every arm runs the same number of times, interleaved run by run, so a change in machine load hits every arm alike. Each factor is compared with the baseline by a two-sided Fisher exact test with a Bonferroni correction, and when the runs cannot settle it the verdict says not enough runs to tell.",
    "Under each guilty factor it prints the first failing run as one shell command, ready to copy. Each run gets its own process group and Flake Court is the child subreaper, so a test cannot leave a server running into the next run.",
    "I built it in Rust for the Silicon Valley Buildathon, with one dependency. Eight sample tests, each flaky for one known reason, are put on trial by the test suite. It runs on Linux only, and the clock factor has been tested with a small fake clock library, not with real libfaketime."
];

export default entry;
