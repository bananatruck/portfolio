"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { SkillGroup } from "@/lib/profile";

/**
 * Skills, beside the portrait. Closed, it is one line of the main ones. Resting the pointer on it
 * opens the full list in place, easing the page below it down; a click pins it open, and a second
 * click closes it.
 */
export function SkillsPeek({ groups, headline }: { groups: SkillGroup[]; headline: string }) {
    const [pinned, setPinned] = useState(false);
    const [peek, setPeek] = useState(false);
    const open = pinned || peek;

    return (
        <div
            className="mt-7 min-w-0"
            onPointerEnter={(e) => e.pointerType === "mouse" && setPeek(true)}
            onPointerLeave={() => setPeek(false)}
            onFocus={() => setPeek(true)}
            onBlur={() => setPeek(false)}
        >
            <button
                type="button"
                aria-expanded={open}
                aria-controls="skills-panel"
                aria-label={pinned ? "Skills: close the full list" : "Skills: keep the full list open"}
                onClick={() => setPinned((p) => !p)}
                data-cursor="self"
                className="flex w-full min-w-0 items-baseline gap-4 border-y border-foreground/25 py-3 text-left font-mono text-xs"
            >
                <span className="font-bold">skills</span>
                <span className={`min-w-0 flex-1 truncate text-foreground/60 transition-opacity duration-150 ${open ? "opacity-0" : ""}`}>{headline}</span>
                <Plus aria-hidden className={`h-3.5 w-3.5 shrink-0 self-center transition-transform duration-200 motion-reduce:transition-none ${pinned ? "rotate-45" : ""}`} />
            </button>

            <div
                id="skills-panel"
                className={`skills-panel grid border-b ${open ? "is-open border-foreground/25" : "border-transparent"}`}
            >
                <div className="min-h-0 overflow-hidden">
                    <dl className="grid gap-x-10 gap-y-4 pb-4 pt-4 sm:grid-cols-2">
                        {groups.map((group) => (
                            <div key={group.label}>
                                <dt className="font-mono text-[11px] text-foreground/55">{group.label}</dt>
                                <dd className="mt-1 font-read text-sm leading-relaxed">{group.items.join(", ")}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </div>
    );
}
