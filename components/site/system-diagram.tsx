"use client";

import { useState } from "react";
import type { Diagram, DiagramNode } from "@/lib/diagrams";

const CELL_W = 196, CELL_H = 108, NODE_W = 164, NODE_H = 62, PAD = 14;

const nx = (n: DiagramNode) => PAD + n.col * CELL_W;
const ny = (n: DiagramNode) => PAD + n.row * CELL_H;

/** A right-angled path from one node to another, leaving and entering at the nearest sides. */
function route(a: DiagramNode, b: DiagramNode): { d: string; lx: number; ly: number } {
    const ax = nx(a), ay = ny(a), bx = nx(b), by = ny(b);
    if (a.col === b.col) {
        const x = ax + NODE_W / 2;
        const down = b.row > a.row;
        const y1 = down ? ay + NODE_H : ay, y2 = down ? by - 5 : by + NODE_H + 5;
        return { d: `M${x} ${y1}V${y2}`, lx: x + 8, ly: (y1 + y2) / 2 + 4 };
    }
    const right = b.col > a.col;
    const x1 = right ? ax + NODE_W : ax, x2 = right ? bx - 5 : bx + NODE_W + 5;
    const y1 = ay + NODE_H / 2, y2 = by + NODE_H / 2;
    if (a.row === b.row) return { d: `M${x1} ${y1}H${x2}`, lx: (x1 + x2) / 2, ly: y1 - 7 };
    const mid = (x1 + x2) / 2;
    return { d: `M${x1} ${y1}H${mid}V${y2}H${x2}`, lx: mid + 6, ly: (y1 + y2) / 2 + 4 };
}

/**
 * A system diagram you can read two ways: press a part to see what it does,
 * or walk through the flow one step at a time.
 */
export function SystemDiagram({ diagram }: { diagram: Diagram }) {
    const [selected, setSelected] = useState<string | null>(null);
    const [step, setStep] = useState(-1);

    const width = PAD * 2 + (diagram.cols - 1) * CELL_W + NODE_W;
    const height = PAD * 2 + (diagram.rows - 1) * CELL_H + NODE_H;
    const byId = Object.fromEntries(diagram.nodes.map((n) => [n.id, n]));
    const walking = step >= 0;
    const reached = new Set(walking ? diagram.steps.slice(0, step + 1).flatMap((s) => s.nodes) : diagram.nodes.map((n) => n.id));
    const current = new Set(walking ? diagram.steps[step].nodes : []);
    const node = selected ? byId[selected] : null;

    const go = (next: number) => {
        setSelected(null);
        setStep(Math.max(-1, Math.min(diagram.steps.length - 1, next)));
    };

    const control = "border border-foreground px-3 py-1.5 font-mono text-xs transition-colors hover:bg-foreground hover:text-background disabled:pointer-events-none disabled:opacity-30";

    return (
        <figure className="border border-foreground bg-background shadow-[4px_4px_0px_0px_hsl(var(--foreground))]">
            <div className="overflow-x-auto">
                <svg
                    viewBox={`0 0 ${width} ${height}`}
                    role="group"
                    aria-label="System diagram"
                    className="block h-auto w-full text-foreground"
                    style={{ minWidth: `${diagram.cols * 8.5}rem` }}
                >
                    <defs>
                        <marker id="arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                            <path d="M0 0L8 4L0 8z" fill="currentColor" />
                        </marker>
                    </defs>

                    {diagram.edges.map((edge) => {
                        const a = byId[edge.from], b = byId[edge.to];
                        const { d, lx, ly } = route(a, b);
                        const on = reached.has(a.id) && reached.has(b.id);
                        const lit = selected ? selected === a.id || selected === b.id : true;
                        return (
                            <g key={`${edge.from}-${edge.to}`} opacity={on && lit ? 1 : on ? 0.35 : 0.18} className="transition-opacity duration-300 motion-reduce:transition-none">
                                <path d={d} fill="none" stroke="currentColor" strokeWidth={1.5} strokeDasharray={on ? undefined : "4 4"} markerEnd="url(#arrow)" />
                                {edge.label && (
                                    <text x={lx} y={ly} textAnchor={a.row === b.row ? "middle" : "start"} fontSize="10.5" className="fill-current font-mono">
                                        {edge.label}
                                    </text>
                                )}
                            </g>
                        );
                    })}

                    {diagram.nodes.map((n) => {
                        const active = current.has(n.id) || selected === n.id;
                        const on = reached.has(n.id);
                        return (
                            <g
                                key={n.id}
                                role="button"
                                tabIndex={0}
                                aria-pressed={selected === n.id}
                                aria-label={`${n.label}${n.note ? `, ${n.note}` : ""}`}
                                onClick={() => setSelected(selected === n.id ? null : n.id)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                        e.preventDefault();
                                        setSelected(selected === n.id ? null : n.id);
                                    }
                                }}
                                opacity={on ? 1 : 0.28}
                                className="cursor-pointer outline-none transition-opacity duration-300 motion-reduce:transition-none [&:focus-visible>rect]:[stroke-width:3]"
                            >
                                <rect
                                    x={nx(n)}
                                    y={ny(n)}
                                    width={NODE_W}
                                    height={NODE_H}
                                    stroke="currentColor"
                                    strokeWidth={1.5}
                                    className={`transition-[fill] duration-200 ${active ? "fill-foreground" : "fill-background hover:fill-[hsl(var(--foreground)/0.08)]"}`}
                                />
                                <text x={nx(n) + NODE_W / 2} y={ny(n) + (n.note ? 27 : 36)} textAnchor="middle" fontSize="13.5" fontWeight={600} className={`pointer-events-none font-display ${active ? "fill-background" : "fill-current"}`}>
                                    {n.label}
                                </text>
                                {n.note && (
                                    <text x={nx(n) + NODE_W / 2} y={ny(n) + 45} textAnchor="middle" fontSize="10.5" opacity={0.7} className={`pointer-events-none font-mono ${active ? "fill-background" : "fill-current"}`}>
                                        {n.note}
                                    </text>
                                )}
                            </g>
                        );
                    })}
                </svg>
            </div>

            <figcaption className="border-t border-foreground px-4 py-4 sm:px-5">
                <div aria-live="polite" className="min-h-[4.5rem]">
                    {node ? (
                        <>
                            <p className="font-display text-base font-bold">{node.label}</p>
                            <p className="mt-1 max-w-[70ch] font-read text-sm leading-relaxed text-foreground/80">{node.detail}</p>
                        </>
                    ) : walking ? (
                        <>
                            <p className="font-mono text-[11px] text-foreground/55">step {step + 1} of {diagram.steps.length}</p>
                            <p className="mt-1 max-w-[70ch] font-read text-sm leading-relaxed">{diagram.steps[step].text}</p>
                        </>
                    ) : (
                        <>
                            <p className="max-w-[70ch] font-read text-sm leading-relaxed text-foreground/80">{diagram.caption}</p>
                            <p className="mt-1 font-mono text-[11px] text-foreground/55">Press a part to see what it does, or walk through the flow.</p>
                        </>
                    )}
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                    {walking ? (
                        <>
                            <button type="button" className={control} onClick={() => go(step - 1)} disabled={step === 0}>Back</button>
                            <button type="button" className={control} onClick={() => go(step + 1)} disabled={step === diagram.steps.length - 1}>Next step</button>
                            <button type="button" className={`${control} border-transparent underline underline-offset-4`} onClick={() => go(-1)}>Show everything</button>
                        </>
                    ) : (
                        <button type="button" className={`${control} bg-foreground text-background hover:bg-background hover:text-foreground`} onClick={() => go(0)}>Walk through it</button>
                    )}
                </div>
            </figcaption>
        </figure>
    );
}
