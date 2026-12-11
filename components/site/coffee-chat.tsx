"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Mail } from "lucide-react";
import { chatMailto, coffeeChat, formatSlot, upcomingDays, type ChatDay } from "@/lib/coffee-chat";
import { identity } from "@/lib/profile";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

/**
 * Pick a day and a time, then send it from your own email app. Nothing is
 * stored or sent from this page, so there is no form to abuse and no data to leak.
 */
export function CoffeeChat({ align = "left", className = "" }: { align?: "left" | "right"; className?: string }) {
    const [open, setOpen] = useState(false);
    const [days, setDays] = useState<ChatDay[]>([]);
    const [dayKey, setDayKey] = useState<string | null>(null);
    const [slot, setSlot] = useState<string | null>(null);
    const root = useRef<HTMLDivElement>(null);
    const trigger = useRef<HTMLButtonElement>(null);
    const panelId = useId();

    useEffect(() => {
        if (!open) return;
        const list = upcomingDays(new Date());
        setDays(list);
        setDayKey((current) => current ?? list.find((d) => d.slots.length)?.key ?? null);

        const onKey = (e: KeyboardEvent) => {
            if (e.key !== "Escape") return;
            setOpen(false);
            trigger.current?.focus();
        };
        const onDown = (e: PointerEvent) => {
            if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
        };
        document.addEventListener("keydown", onKey);
        document.addEventListener("pointerdown", onDown);
        return () => {
            document.removeEventListener("keydown", onKey);
            document.removeEventListener("pointerdown", onDown);
        };
    }, [open]);

    const day = days.find((d) => d.key === dayKey) ?? null;
    const months = Array.from(new Set(days.map((d) => d.month))).join(" and ");
    const lead = days.length ? days[0].weekday : 0;

    return (
        <div ref={root} className={`relative ${open ? "z-50" : ""} ${className}`}>
            <button
                ref={trigger}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                aria-label="Coffee chat: book a time"
                onClick={() => setOpen((v) => !v)}
                className="group inline-flex items-center gap-1.5 font-mono text-xs font-bold text-foreground underline decoration-foreground/30 decoration-dashed underline-offset-4 hover:decoration-foreground hover:decoration-solid"
            >
                coffee
                <ChevronDown aria-hidden className={`h-3.5 w-3.5 transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`} />
            </button>

            {open && (
                <div
                    id={panelId}
                    role="dialog"
                    aria-label="Book a coffee chat"
                    className={`panel-in absolute top-full z-[60] mt-2.5 w-[min(16.5rem,calc(100vw-2.5rem))] border border-foreground bg-background p-3.5 text-left text-foreground shadow-[4px_4px_0px_0px_hsl(var(--foreground))] ${align === "right" ? "right-0" : "left-0"}`}
                >
                    <div className="flex items-baseline justify-between gap-3 border-b border-foreground pb-1.5 font-mono text-[11px]">
                        <span className="font-bold">{coffeeChat.minutes} min, {months}</span>
                        <button type="button" onClick={() => { setOpen(false); trigger.current?.focus(); }} className="text-foreground/60 hover:underline underline-offset-4">
                            close
                        </button>
                    </div>

                    <div className="mt-2.5 grid grid-cols-7 gap-1 text-center font-mono text-[11px]">
                        {WEEKDAYS.map((w, i) => (
                            <span key={i} aria-hidden className="text-[9px] leading-4 text-foreground/40">{w}</span>
                        ))}
                        {Array.from({ length: lead }, (_, i) => <span key={`lead-${i}`} />)}
                        {days.map((d) => {
                            const free = d.slots.length > 0;
                            const on = d.key === dayKey;
                            return free ? (
                                <button
                                    key={d.key}
                                    type="button"
                                    aria-pressed={on}
                                    aria-label={d.label}
                                    onClick={() => { setDayKey(d.key); setSlot(null); }}
                                    className={`h-7 border font-bold transition-colors ${on ? "border-foreground bg-foreground text-background" : "border-foreground/40 hover:border-foreground hover:bg-foreground hover:text-background"}`}
                                >
                                    {d.day}
                                </button>
                            ) : (
                                <span key={d.key} aria-label={`${d.label}, not available`} className="grid h-7 place-items-center text-foreground/25">
                                    {d.day}
                                </span>
                            );
                        })}
                    </div>

                    <p className="mt-3 font-mono text-[11px] font-bold">{day ? day.label : "Pick a day"}</p>
                    <div className="mt-1.5 grid min-h-[1.875rem] grid-cols-3 gap-1">
                        {day?.slots.map((s) => (
                            <button
                                key={s}
                                type="button"
                                aria-pressed={s === slot}
                                onClick={() => setSlot(s)}
                                className={`border py-1.5 font-mono text-[11px] font-bold transition-colors ${s === slot ? "border-foreground bg-foreground text-background" : "border-foreground/40 hover:border-foreground hover:bg-foreground hover:text-background"}`}
                            >
                                {formatSlot(s)}
                            </button>
                        ))}
                    </div>

                    {day && slot ? (
                        <a href={chatMailto(identity.email, day, slot)} aria-label="Email Kesh this time" className="ink-button mt-3 w-full !py-2">
                            <Mail aria-hidden className="h-3.5 w-3.5" />
                            email
                        </a>
                    ) : (
                        <span aria-disabled className="ink-button pointer-events-none mt-3 w-full !py-2 opacity-35">
                            <Mail aria-hidden className="h-3.5 w-3.5" />
                            email
                        </span>
                    )}

                    <p className="mt-2.5 font-mono text-[10px] leading-snug text-foreground/55">
                        {coffeeChat.timeZoneLabel}. Video, or in person near Long Beach.
                    </p>
                </div>
            )}
        </div>
    );
}
