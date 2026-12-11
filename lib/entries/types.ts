// A project entry is plain paragraphs, with a photo wherever a new point starts.
// See AGENTS.md for the rules entries follow. People are left unnamed on purpose.

export type EntryImage = { src: string; alt: string; caption?: string; width: number; height: number };
export type EntryBlock = string | EntryImage | "diagram";
