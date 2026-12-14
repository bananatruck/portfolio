// One file per project, named by slug. This list is the only place an entry is registered.
import type { EntryBlock } from "./types";
import agentPassport from "./agent-passport";
import agentReceipts from "./agent-receipts";
import almanack from "./almanack";
import barter from "./barter";
import binItRight from "./bin-it-right";
import claimGraph from "./claim-graph";
import clankerTracker from "./clanker-tracker";
import csulbTracker from "./csulb-tracker";
import cyno from "./cyno";
import datasheetDesk from "./datasheet-desk";
import devflowAgent from "./devflow-agent";
import docweave from "./docweave";
import employmentmaxxing from "./employmentmaxxing";
import errorBars from "./error-bars";
import fablefrog from "./fablefrog";
import flakeCourt from "./flake-court";
import gates from "./gates";
import hubris from "./hubris";
import jmGlobalLogistics from "./jm-global-logistics";
import keshBoy from "./kesh-boy";
import keshOs from "./kesh-os";
import launchguard from "./launchguard";
import leakClock from "./leak-clock";
import luyten from "./luyten";
import makeTheTransfer from "./make-the-transfer";
import nervFieldnotes from "./nerv-fieldnotes";
import nervtop from "./nervtop";
import nijello from "./nijello";
import openDoor from "./open-door";
import piiRouter from "./pii-router";
import quickBits from "./quick-bits";
import showMeWhere from "./show-me-where";
import slideCheck from "./slide-check";
import triageDesk from "./triage-desk";

export const entries: Record<string, EntryBlock[]> = {
    "agent-passport": agentPassport,
    "agent-receipts": agentReceipts,
    almanack,
    barter,
    "bin-it-right": binItRight,
    "claim-graph": claimGraph,
    "clanker-tracker": clankerTracker,
    "csulb-tracker": csulbTracker,
    cyno,
    "datasheet-desk": datasheetDesk,
    "devflow-agent": devflowAgent,
    docweave,
    employmentmaxxing,
    "error-bars": errorBars,
    fablefrog,
    "flake-court": flakeCourt,
    gates,
    hubris,
    "jm-global-logistics": jmGlobalLogistics,
    "kesh-boy": keshBoy,
    "kesh-os": keshOs,
    launchguard,
    "leak-clock": leakClock,
    luyten,
    "make-the-transfer": makeTheTransfer,
    "nerv-fieldnotes": nervFieldnotes,
    nervtop,
    nijello,
    "open-door": openDoor,
    "pii-router": piiRouter,
    "quick-bits": quickBits,
    "show-me-where": showMeWhere,
    "slide-check": slideCheck,
    "triage-desk": triageDesk,
};
