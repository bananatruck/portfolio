import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "nervtop is a system monitor for the Linux terminal. Per-core CPU, memory, GPUs, temperatures and fans, storage, network, battery and processes sit on one screen, and three status cells vote NOMINAL, CAUTION or CRITICAL.",
    "A collector thread, an input thread and a signal thread feed one channel, and the main thread redraws only on a sample, a key or a resize. Data comes from /proc, /sys and nvidia-smi, and a reading it cannot get shows as NO DATA instead of a guess.",
    "A rule rises only after 3 consecutive samples by default, so a single spike does not flip a cell. There are nine alert rules with warn and crit thresholds, such as CPU usage at 85 and 95.",
    { src: "/story/nervtop-processes.webp", alt: "The nervtop processes screen sorted by CPU, with PID, user, CPU, memory, state and name columns under a critical disk banner", caption: "Processes, in a test machine with full read-only mounts.", width: 1032, height: 672 },
    "It is a static Linux x86_64 binary written in Rust, and the terminal needs to be at least 80 columns by 24 rows. It ships with 327 passing tests, version 0.1.3.",
];

export default entry;
