"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Cpu, ExternalLink, Github, Terminal, Trophy, X } from "lucide-react";
import { isInternalLink, type Project } from "@/lib/projects";
import { ProjectPreview, StatusDot } from "@/components/project-card";

interface ProjectModalProps {
    project: Project | null;
    isOpen: boolean;
    onClose: () => void;
}

const chip = "inline-flex items-center gap-1.5 border border-foreground/40 px-2 py-0.5 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-foreground/80";
const linkButton =
    "inline-flex items-center justify-center gap-2 border border-foreground px-3 py-2 font-mono text-xs font-bold uppercase tracking-wider shadow-[2px_2px_0px_0px_hsl(var(--foreground))] transition-colors";

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
    const [mounted, setMounted] = useState(false);
    const closeRef = useRef<HTMLButtonElement>(null);
    const onCloseRef = useRef(onClose);
    onCloseRef.current = onClose;

    useEffect(() => setMounted(true), []);

    // Escape closes, the page behind stops scrolling, and focus moves into the dialog.
    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onCloseRef.current();
        };
        const previous = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKey);
        closeRef.current?.focus();
        return () => {
            document.body.style.overflow = previous;
            window.removeEventListener("keydown", onKey);
        };
    }, [isOpen]);

    if (!mounted) return null;

    return createPortal(
        <AnimatePresence>
            {isOpen && project && (
                <>
                    <motion.div
                        key="backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-[9999] bg-black/85"
                    />

                    <motion.div
                        key="dialog"
                        initial={{ opacity: 0, scale: 0.97, y: 16 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.97, y: 12 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 pointer-events-none"
                    >
                        <div
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="project-modal-title"
                            className="w-full max-w-4xl max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] bg-background border-2 border-foreground overflow-hidden shadow-[8px_8px_0px_0px_hsl(var(--foreground))] pointer-events-auto relative flex flex-col text-foreground"
                        >
                            {/* Header bar */}
                            <div className="shrink-0 flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b-2 border-foreground bg-foreground text-background font-mono font-bold uppercase tracking-wider select-none">
                                <div className="flex items-center gap-2 min-w-0">
                                    <Terminal className="w-4 h-4 text-emerald-400 shrink-0" />
                                    <span className="text-xs sm:text-sm truncate">PROJECT_DETAILS.EXE // {project.title}</span>
                                </div>
                                <button
                                    ref={closeRef}
                                    onClick={onClose}
                                    aria-label="Close project details"
                                    className="p-1 shrink-0 hover:bg-background/20 transition-colors text-background hover:text-emerald-400"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Body: the only part that scrolls */}
                            <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain p-4 sm:p-6">
                                <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-5 sm:gap-6">
                                    {/* Left: preview and links */}
                                    <div className="space-y-4 min-w-0">
                                        <ProjectPreview
                                            project={project}
                                            sizes="(min-width: 768px) 420px, 92vw"
                                            className="aspect-[16/10] w-full border border-foreground"
                                        />

                                        <div className="grid grid-cols-2 gap-2.5">
                                            {project.demo &&
                                                (isInternalLink(project.demo) ? (
                                                    <Link href={project.demo} onClick={onClose} className={`${linkButton} col-span-2 bg-foreground text-background hover:bg-emerald-500 hover:text-black hover:border-emerald-500`}>
                                                        <ArrowRight className="w-4 h-4" /> {project.demoLabel ?? "Open"}
                                                    </Link>
                                                ) : (
                                                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className={`${linkButton} col-span-2 bg-foreground text-background hover:bg-emerald-500 hover:text-black hover:border-emerald-500`}>
                                                        <ExternalLink className="w-4 h-4" /> {project.demoLabel ?? "Live demo"}
                                                    </a>
                                                ))}
                                            {project.github && (
                                                <a href={project.github} target="_blank" rel="noopener noreferrer" className={`${linkButton} ${project.devpost ? "" : "col-span-2"} bg-background hover:bg-foreground hover:text-background`}>
                                                    <Github className="w-4 h-4" /> Source
                                                </a>
                                            )}
                                            {project.devpost && (
                                                <a href={project.devpost} target="_blank" rel="noopener noreferrer" className={`${linkButton} ${project.github ? "" : "col-span-2"} bg-background hover:bg-foreground hover:text-background`}>
                                                    <ExternalLink className="w-4 h-4" /> Devpost
                                                </a>
                                            )}
                                        </div>
                                        {!project.demo && !project.github && !project.devpost && (
                                            <p className="font-mono text-[11px] text-foreground/60">Private repository, no public links yet.</p>
                                        )}
                                    </div>

                                    {/* Right: details */}
                                    <div className="space-y-4 min-w-0">
                                        <div>
                                            {project.award && (
                                                <p className="inline-flex items-center gap-1.5 mb-3 bg-emerald-500 text-black px-2 py-1 font-mono text-[11px] font-black uppercase tracking-widest">
                                                    <Trophy className="w-3.5 h-3.5" /> {project.award}
                                                </p>
                                            )}
                                            <h2 id="project-modal-title" className="text-2xl sm:text-3xl font-black font-display uppercase tracking-wider text-foreground border-b border-foreground/30 pb-1 mb-2 break-words">
                                                {project.title}
                                            </h2>
                                            <p className="text-sm sm:text-base font-read font-semibold leading-snug text-foreground">{project.tagline}</p>
                                        </div>

                                        <div className="flex flex-wrap gap-1.5">
                                            <span className={chip}>{project.year}</span>
                                            <span className={chip}>{project.category}</span>
                                            {project.status && (
                                                <span className={chip}>
                                                    <StatusDot status={project.status} /> {project.status}
                                                </span>
                                            )}
                                            {project.event && <span className={chip}>{project.event}</span>}
                                            {project.team && <span className={`${chip} normal-case`}>{project.team}</span>}
                                        </div>

                                        <p className="text-sm font-read leading-relaxed text-foreground/80">{project.description}</p>

                                        <div>
                                            <h3 className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-500 mb-2 flex items-center gap-2 uppercase tracking-wider">
                                                <Cpu className="w-4 h-4" />
                                                Stack
                                            </h3>
                                            <div className="flex flex-wrap gap-1.5">
                                                {project.tags.map((tag) => (
                                                    <span key={tag} className="font-mono text-xs border border-foreground/40 bg-foreground/5 px-2 py-0.5">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        <Link
                                            href={`/projects/${project.slug}`}
                                            onClick={onClose}
                                            className="group/info flex items-center justify-between gap-3 border-2 border-foreground px-4 py-3 font-mono text-sm font-bold uppercase tracking-wider hover:bg-foreground hover:text-background transition-colors"
                                        >
                                            <span>
                                                <span className="text-emerald-500 mr-2">❯</span>
                                                Full project info
                                            </span>
                                            <ArrowRight className="w-4 h-4 transition-transform group-hover/info:translate-x-1" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>,
        document.body,
    );
}
