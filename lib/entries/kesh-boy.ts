import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "KESH_BOY is a Game Boy Advance hidden inside this site. Hold the Garchomp in the Elsewhere section for 1500 ms and the console opens over the page.",
    "I grew up without a console and played ROM hacks on an old Android phone, and emulators are how I got into computers.",
    "It is two applications that talk through a postMessage bridge. React draws the console, and an EmulatorJS and mGBA core runs in a separate frame. The overlay is a dynamic import, so nothing downloads until the hold completes.",
    "The console and its bridge take 2,893 lines across components/secret-game.",
    "diagram",
    "The menu offers three console skins, KESH_BOY, GLACIER and GAME BOY, and a Load file option.",
    { src: "/story/kesh-boy-console-menu.webp", alt: "The KESH_BOY console with its Emulator menu open, offering three console skins and a Load file option", caption: "The console menu.", width: 1280, height: 800 },
    "Each cartridge gets six save state slots. A file you load yourself is read in the browser and never uploaded.",
];

export default entry;
