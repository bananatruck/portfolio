// One file per project, named by slug. This list is the only place an entry is registered.
import type { EntryBlock } from "./types";
import luyten from "./luyten";

export const entries: Record<string, EntryBlock[]> = {
    luyten,
};
