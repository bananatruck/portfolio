// One file per project, named by slug. This list is the only place an entry is registered.
import type { EntryBlock } from "./types";
import agentPassport from "./agent-passport";
import almanack from "./almanack";
import barter from "./barter";
import binItRight from "./bin-it-right";
import csulbTracker from "./csulb-tracker";
import devflowAgent from "./devflow-agent";
import docweave from "./docweave";
import employmentmaxxing from "./employmentmaxxing";
import fablefrog from "./fablefrog";
import hubris from "./hubris";
import jmGlobalLogistics from "./jm-global-logistics";
import launchguard from "./launchguard";
import luyten from "./luyten";
import nijello from "./nijello";
import piiRouter from "./pii-router";
import quickBits from "./quick-bits";

export const entries: Record<string, EntryBlock[]> = {
    "agent-passport": agentPassport,
    almanack,
    barter,
    "bin-it-right": binItRight,
    "csulb-tracker": csulbTracker,
    "devflow-agent": devflowAgent,
    docweave,
    employmentmaxxing,
    fablefrog,
    hubris,
    "jm-global-logistics": jmGlobalLogistics,
    launchguard,
    luyten,
    nijello,
    "pii-router": piiRouter,
    "quick-bits": quickBits,
};
