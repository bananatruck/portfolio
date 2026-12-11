"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/projects";

/** The screenshot, or a terminal `cat README.md` panel when a project has none. */
export function ProjectPreview({
    project,
    sizes,
    priority,
    className,
    imgClassName,
}: {
    project: Project;
    sizes: string;
    priority?: boolean;
    className?: string;
    imgClassName?: string;
}) {
    return (
        <div className={cn("relative overflow-hidden bg-neutral-950", className)}>
            {project.image ? (
                <Image
                    src={project.image}
                    alt={project.imageAlt ?? `${project.title} screenshot`}
                    fill
                    sizes={sizes}
                    priority={priority}
                    className={cn("object-cover object-top", imgClassName)}
                />
            ) : (
                <div className="absolute inset-0 p-5 sm:p-6 font-mono text-left bg-[radial-gradient(#ffffff14_1px,transparent_1.2px)] [background-size:6px_6px]">
                    <p className="text-xs text-neutral-400">
                        <span className="text-current">❯</span> cat README.md
                    </p>
                    <p className="mt-3 text-lg sm:text-xl font-bold text-neutral-100"># {project.title}</p>
                    <p className="mt-2 font-read text-sm leading-relaxed text-neutral-300 line-clamp-4">{project.tagline}</p>
                    <p className="mt-3 text-[11px] text-current">{project.tags.slice(0, 4).map((t) => `--${t.toLowerCase().replace(/\s+/g, "-")}`).join(" ")}</p>
                </div>
            )}
        </div>
    );
}
