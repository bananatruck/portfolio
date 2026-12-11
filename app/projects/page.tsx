import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProjectsIndex } from "@/components/site/projects-index";

export const metadata: Metadata = {
    title: "Projects - Kesh",
    description: "Systems, tools, hackathon builds and experiments by Keshav Jindal, each with a full write-up, live demo and source.",
};

export default function ProjectsPage() {
    return (
        <div className="mx-auto max-w-[70rem] px-5 pb-24 pt-24 sm:px-8 sm:pt-28">
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-b border-foreground pb-4">
                <div>
                    <Link href="/" className="inline-flex items-center gap-1.5 font-mono text-xs font-bold hover:underline underline-offset-4">
                        <ArrowLeft aria-hidden className="h-3.5 w-3.5" /> home
                    </Link>
                    <h1 data-vt="vt-projects" className="mt-4 w-fit font-display text-5xl font-bold uppercase leading-none tracking-tighter sm:text-6xl">Projects</h1>
                </div>
            </div>

            <div className="mt-8">
                <ProjectsIndex />
            </div>
        </div>
    );
}
