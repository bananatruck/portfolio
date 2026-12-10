import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";
import { ProjectsIndex } from "@/components/site/projects-index";

export const metadata: Metadata = {
    title: "Projects - Kesh",
    description: "Systems, tools, hackathon builds and experiments by Keshav Jindal, each with a full write-up, live demo and source.",
};

export default function ProjectsPage() {
    return (
        <div className="mx-auto max-w-[76rem] px-5 pb-24 pt-24 sm:px-8 sm:pt-28">
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-b border-foreground pb-4">
                <div>
                    <Link href="/" className="inline-flex items-center gap-1.5 font-mono text-xs font-bold hover:underline underline-offset-4">
                        <ArrowLeft aria-hidden className="h-3.5 w-3.5" /> Home
                    </Link>
                    <h1 className="mt-4 font-display text-5xl font-bold uppercase leading-none tracking-tighter sm:text-6xl">Projects</h1>
                </div>
                <Link href="/projects/terminal" className="inline-flex items-center gap-2 font-mono text-xs font-bold underline decoration-foreground/40 underline-offset-4 hover:decoration-foreground">
                    <Terminal aria-hidden className="h-3.5 w-3.5" /> Browse from the terminal
                </Link>
            </div>

            <div className="mt-8">
                <ProjectsIndex />
            </div>
        </div>
    );
}
