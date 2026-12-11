"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Play, Terminal, X } from "lucide-react";
import { isInternalLink, type Project } from "@/lib/projects";
import { ProjectPreview } from "@/components/project-card";

/** The screenshot, swapped for the live demo in an iframe when the site allows it. */
export function DemoPanel({ project }: { project: Project }) {
    const [running, setRunning] = useState(false);
    const canEmbed = !!project.demo && !!project.embeddable && !isInternalLink(project.demo);
    const host = project.demo && !isInternalLink(project.demo) ? new URL(project.demo).host + new URL(project.demo).pathname : project.demo;

    return (
        <div className="border border-foreground bg-background shadow-[4px_4px_0px_0px_hsl(var(--foreground))]">
            {/* Window bar */}
            <div className="flex items-center justify-between gap-3 px-3 sm:px-4 py-2.5 border-b border-foreground font-mono text-[11px] font-bold">
                <div className="flex items-center gap-1.5 shrink-0">
                    <span className="w-2.5 h-2.5 border border-foreground" />
                    <span className="w-2.5 h-2.5 border border-foreground bg-foreground" />
                    <span className="w-2.5 h-2.5 border border-foreground" />
                </div>
                <div className="flex items-center gap-1.5 min-w-0 text-foreground/70">
                    <Terminal className="w-3.5 h-3.5 text-current shrink-0" />
                    <span className="truncate">{running ? host : `~/projects/${project.slug}/preview`}</span>
                </div>
                <span className={`shrink-0 uppercase tracking-widest ${running ? "text-current" : "text-foreground/50"}`}>{running ? "live" : "still"}</span>
            </div>

            {/* Screen */}
            {running && project.demo ? (
                <iframe
                    src={project.demo}
                    title={`${project.title} live demo`}
                    loading="lazy"
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                    referrerPolicy="no-referrer"
                    className="block w-full h-[70vh] min-h-[420px] max-h-[760px] bg-white"
                />
            ) : project.image ? (
                <div data-vt={`vt-cover-${project.slug}`}>
                    <ProjectPreview
                        project={project}
                        priority
                        sizes="(min-width: 1024px) 1100px, 100vw"
                        className="aspect-[16/10] w-full"
                    />
                </div>
            ) : (
                // No screenshot: a short README in the terminal instead of a big empty frame.
                <div className="bg-neutral-950 text-neutral-200 p-5 sm:p-8 font-mono bg-[radial-gradient(#ffffff14_1px,transparent_1.2px)] [background-size:6px_6px]">
                    <p className="text-xs text-neutral-400">
                        <span className="text-current">❯</span> cat README.md
                    </p>
                    <p className="mt-3 text-2xl sm:text-3xl font-bold text-neutral-50"># {project.title}</p>
                    <p className="mt-3 max-w-[68ch] font-read text-sm sm:text-base leading-relaxed text-neutral-300">{project.tagline}</p>
                    <p className="mt-4 text-xs text-current break-words">
                        {project.tags.map((t) => `--${t.toLowerCase().replace(/\s+/g, "-")}`).join(" ")}
                    </p>
                    <p className="mt-6 text-xs text-neutral-400">
                        <span className="text-current">❯</span> ls ./notes
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-xs sm:text-sm text-neutral-200">
                        {project.sections.map((section, i) => (
                            <li key={section.title}>
                                {String(i + 1).padStart(2, "0")}-{section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}.md
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Controls */}
            {project.demo ? (
                <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 px-3 sm:px-4 py-3 border-t border-foreground">
                    {canEmbed &&
                        (running ? (
                            <button type="button" onClick={() => setRunning(false)} aria-label="Stop the demo and show the screenshot" className="paper-button">
                                <X className="w-4 h-4" /> stop
                            </button>
                        ) : (
                            <button type="button" onClick={() => setRunning(true)} aria-label="Run the demo on this page" className="ink-button">
                                <Play className="w-4 h-4" /> run
                            </button>
                        ))}
                    {isInternalLink(project.demo) ? (
                        <Link href={project.demo} className="ink-button">
                            <ArrowRight className="w-4 h-4" /> {project.demoLabel ?? "open"}
                        </Link>
                    ) : (
                        <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label="Open the demo in a new tab" className="paper-button">
                            <ExternalLink className="w-4 h-4" /> open
                        </a>
                    )}
                    {project.demoLabel === "simulation" && (
                        <span className="font-mono text-[11px] text-foreground/60 sm:ml-auto">The hosted demo runs in simulated mode.</span>
                    )}
                </div>
            ) : (
                <p className="px-3 sm:px-4 py-3 border-t border-foreground font-mono text-[11px] text-foreground/60">
                    {project.github ? "No hosted demo. The source and README are on GitHub." : "No public demo or repository yet."}
                </p>
            )}
        </div>
    );
}
