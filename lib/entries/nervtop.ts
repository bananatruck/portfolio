import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "nervtop is a system monitor for the Linux terminal. Per-core CPU, memory, GPUs, temperatures and fans, storage, network, battery and processes sit on one screen, and three status cells vote NOMINAL, CAUTION or CRITICAL.",
    { src: "/story/nervtop-overview.webp", alt: "The nervtop overview screen: the consensus strip reads CRITICAL with a SPLIT 1-1-1 vote, above CPU, memory, storage, network, processes and alerts panels", caption: "The three cells split, and the verdict is CRITICAL.", width: 1368, height: 888 },
    "A collector thread, an input thread and a signal thread feed one channel, and the main thread redraws only on a sample, a key or a resize. Data comes from /proc, /sys and nvidia-smi, and a reading it cannot get shows as NO DATA instead of a guess.",
    "A rule rises only after 3 consecutive samples by default, so a single spike does not flip a cell. There are nine alert rules with warn and crit thresholds, such as CPU usage at 85 and 95.",
    "The processes screen sorts by any column and filters as you type.",
    { src: "/story/nervtop-processes.webp", alt: "The nervtop processes screen sorted by CPU, with PID, user, CPU, memory, state and name columns under a critical disk banner", caption: "The processes screen, with the disk banner raised by read-only mounts at 100%.", width: 1032, height: 672 },
    "It is a static Linux x86_64 binary written in Rust with 327 passing tests, and the terminal needs to be at least 80 columns by 24 rows. In power-saver mode at 1000 ms, version 0.1.2 used 5.63% of one core and 6.2 MiB resident.",
];

export default entry;
