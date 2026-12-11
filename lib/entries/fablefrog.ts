import type { EntryBlock } from "./types";

const entry: EntryBlock[] = [
    "FableFrog is a storytelling chatbot that builds a story with a child and reads it aloud. We built it in 36 hours at the UC Berkeley AI Hackathon 2024, as a team.",
    "A Gradio chat streams replies from gpt-3.5-turbo-0125, guided by a 20-rule storyteller prompt that stops at plot checkpoints and asks the child what happens next. It selects from 16 genres, and ElevenLabs text-to-speech narrates each finished reply.",
    "This repository is an earlier prototype of the version we demoed, which is written up on Devpost at https://devpost.com/software/storyteller-ai-h7ro1v."
];

export default entry;
