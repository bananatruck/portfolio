"use client";

import { Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

interface TerminalWindowProps {
    children: React.ReactNode;
    className?: string;
    title?: string;
}

export function TerminalWindow({ children, className, title = "zsh" }: TerminalWindowProps) {
    return (
        <div className={cn("rounded-none overflow-hidden border border-foreground bg-background shadow-[5px_5px_0px_0px_hsl(var(--foreground))]", className)}>
            {/* Terminal Header - Manga Style with Green Accents */}
            <div className="bg-background px-4 py-3 flex items-center justify-between border-b border-foreground select-none">
                {/* Window Controls */}
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full border border-foreground bg-transparent" />
                    <div className="w-3 h-3 rounded-full border border-foreground bg-foreground" />
                    <div className="w-3 h-3 rounded-full border border-foreground bg-transparent" />
                    <span className="w-2 h-2 rounded-full bg-current animate-pulse ml-2" />
                </div>

                {/* Title */}
                <div className="text-xs text-foreground font-mono flex items-center gap-2 font-bold uppercase tracking-widest">
                    <Terminal className="w-4 h-4 text-current" />
                    <span className="text-foreground">{title}</span>
                </div>

                {/* Green Status Badge */}
                <div className="hidden sm:flex items-center gap-1 font-mono text-[10px] text-current font-bold px-1.5 py-0.5 border border-foreground/30 bg-foreground/5">
                    <span>STATUS: READY</span>
                </div>
            </div>

            {/* Terminal Content */}
            <div className="p-6 sm:p-8 font-mono text-sm md:text-base text-foreground bg-background">
                {children}
            </div>
        </div>
    );
}

