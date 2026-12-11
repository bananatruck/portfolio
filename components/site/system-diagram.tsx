"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import type { Diagram, DiagramEdge, DiagramGroup, DiagramNode, DiagramPath, DiagramStep } from "@/lib/diagrams";

const CELL_W = 196, CELL_H = 108, NODE_W = 164, NODE_H = 62, PAD = 14;
/** Room above the first row for a group's label. */
const GROUP_TOP = 22, GROUP_X = 10, GROUP_BOTTOM = 10;

type Walk = { id: string; label: string; button?: string; steps: DiagramStep[]; edges?: DiagramEdge[]; absent?: string[] };

/** The main walk and any alternate scenarios, as one list of choices. */
function walksOf(d: Diagram): Walk[] {
    const main: Walk[] = d.steps.length ? [{ id: "main", label: d.walkLabel ?? "Walk through it", button: d.walkButton ?? "walk", steps: d.steps }] : [];
    return [...main, ...(d.paths ?? []).filter((p: DiagramPath) => p.steps.length)];
}

/**
 * A system diagram you can read three ways: press a part to see what it does,
 * walk through the flow (or one of its scenarios) a step at a time, or open a
 * part that has an inside view.
 */
export function SystemDiagram({ diagram }: { diagram: Diagram }) {
    const uid = useId().replace(/:/g, "");
    const [hover, setHover] = useState(false);
    const [still, setStill] = useState(true);
    const [trail, setTrail] = useState<string[]>([]);
    const [selected, setSelected] = useState<string | null>(null);
    const [walk, setWalk] = useState<{ id: string; step: number } | null>(null);
    const stage = useRef<HTMLDivElement>(null);
    const moved = useRef(false);
    const nextButton = useRef<HTMLButtonElement>(null);
    const started = useRef(false);

    // The level being shown, and the levels above it for the breadcrumb.
    const levels: Diagram[] = [diagram];
    for (const id of trail) {
        const inner = levels[levels.length - 1].nodes.find((n) => n.id === id)?.inner;
        if (!inner) break;
        levels.push(inner);
    }
    const d = levels[levels.length - 1];

    // Starting a walk swaps the buttons, so hand focus to "next" rather than lose it.
    useEffect(() => {
        if (started.current && walk) nextButton.current?.focus();
        started.current = false;
    }, [walk]);

    // Tokens never move under reduced motion; until this is known, assume they should not.
    useEffect(() => {
        const q = window.matchMedia("(prefers-reduced-motion: reduce)");
        const sync = () => setStill(q.matches);
        sync();
        q.addEventListener("change", sync);
        return () => q.removeEventListener("change", sync);
    }, []);

    useEffect(() => {
        if (moved.current) stage.current?.focus();
        moved.current = false;
    }, [trail]);

    const walks = walksOf(d);
    const focusId = selected ?? (walk ? walksOf(d).find((w) => w.id === walk.id)?.steps[walk.step]?.nodes[0] ?? null : null);

    // On a narrow screen the figure scrolls sideways: bring the part in play into view.
    useEffect(() => {
        const el = stage.current;
        const n = focusId ? d.nodes.find((x) => x.id === focusId) : null;
        if (!el || !n || el.scrollWidth <= el.clientWidth) return;
        const scale = el.scrollWidth / (PAD * 2 + (d.cols - 1) * CELL_W + NODE_W);
        const centre = (PAD + n.col * CELL_W + NODE_W / 2) * scale;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.scrollTo({ left: centre - el.clientWidth / 2, behavior: reduce ? "auto" : "smooth" });
    }, [focusId, d]);
    const active = walk ? walks.find((w) => w.id === walk.id) ?? null : null;
    const step = active && walk ? walk.step : -1;
    const absent = new Set(active?.absent ?? []);
    const edges = [...d.edges, ...(active?.edges ?? [])].filter((e) => !absent.has(e.from) && !absent.has(e.to));
    const byId = Object.fromEntries(d.nodes.map((n) => [n.id, n]));
    const reached = new Set(active ? active.steps.slice(0, step + 1).flatMap((s) => s.nodes) : d.nodes.map((n) => n.id));
    const current = new Set(active ? active.steps[step].nodes : []);
    const stop = active ? active.steps.slice(0, step + 1).reduce<string | undefined>((s, x) => x.stop ?? s, undefined) : undefined;
    const node = selected ? byId[selected] : null;

    const top = PAD + (d.groups?.length ? GROUP_TOP : 0);
    const nx = (n: DiagramNode) => PAD + n.col * CELL_W;
    const ny = (n: DiagramNode) => top + n.row * CELL_H;
    const width = PAD * 2 + (d.cols - 1) * CELL_W + NODE_W;
    const height = top + PAD + (d.rows - 1) * CELL_H + NODE_H + (d.groups?.length ? GROUP_BOTTOM : 0);
    const hasStatus = d.nodes.some((n) => n.status);
    const hasInner = d.nodes.some((n) => n.inner);

    /** A right-angled path from one node to another, leaving and entering at the nearest sides. */
    function route(a: DiagramNode, b: DiagramNode): { d: string; lx: number; ly: number; anchor: "start" | "middle" } {
        const ax = nx(a), ay = ny(a), bx = nx(b), by = ny(b);
        if (a.col === b.col) {
            const x = ax + NODE_W / 2;
            const down = b.row > a.row;
            const y1 = down ? ay + NODE_H : ay, y2 = down ? by - 5 : by + NODE_H + 5;
            return { d: `M${x} ${y1}V${y2}`, lx: x + 8, ly: (y1 + y2) / 2 + 4, anchor: "start" };
        }
        const right = b.col > a.col;
        const x1 = right ? ax + NODE_W : ax, x2 = right ? bx - 5 : bx + NODE_W + 5;
        const y1 = ay + NODE_H / 2, y2 = by + NODE_H / 2;
        if (a.row === b.row) return { d: `M${x1} ${y1}H${x2}`, lx: (x1 + x2) / 2, ly: y1 - 7, anchor: "middle" };
        const mid = (x1 + x2) / 2;
        return { d: `M${x1} ${y1}H${mid}V${y2}H${x2}`, lx: mid + 6, ly: (y1 + y2) / 2 + 4, anchor: "start" };
    }

    function groupBox(g: DiagramGroup) {
        const x = PAD + g.col * CELL_W - GROUP_X;
        const y = top + g.row * CELL_H - GROUP_TOP + 4;
        const w = (g.cols - 1) * CELL_W + NODE_W + GROUP_X * 2;
        const h = (g.rows - 1) * CELL_H + NODE_H + GROUP_TOP - 4 + GROUP_BOTTOM - 2;
        return { x, y, w, h };
    }

    const startWalk = (id: string) => {
        started.current = true;
        setSelected(null);
        setWalk({ id, step: 0 });
    };
    const go = (next: number) => {
        if (!active) return;
        setSelected(null);
        if (next < 0) return setWalk(null);
        setWalk({ id: active.id, step: Math.min(active.steps.length - 1, next) });
    };
    const open = (id: string) => {
        moved.current = true;
        setSelected(null);
        setWalk(null);
        setTrail([...trail.slice(0, levels.length - 1), id]);
    };
    const climb = (depth: number) => {
        moved.current = true;
        setSelected(null);
        setWalk(null);
        setTrail(trail.slice(0, depth));
    };

    function onKey(e: KeyboardEvent<HTMLElement>) {
        if (e.key === "Escape") {
            if (selected) setSelected(null);
            else if (active) setWalk(null);
            else if (levels.length > 1) climb(levels.length - 2);
            else return;
            e.preventDefault();
        } else if (active && (e.key === "ArrowRight" || e.key === "ArrowLeft") && (e.target as HTMLElement).tagName !== "INPUT") {
            e.preventDefault();
            go(step + (e.key === "ArrowRight" ? 1 : -1));
        }
    }

    const base = "border border-foreground px-3 py-1.5 font-mono text-xs transition-colors disabled:pointer-events-none disabled:opacity-30";
    const control = `${base} hover:bg-foreground hover:text-background`;
    // The lead button starts in ink and turns to paper on hover; its hover classes must not meet the plain ones.
    const lead = `${base} bg-foreground text-background hover:bg-background hover:text-foreground`;
    const arrow = `arrow-${uid}`, tone = `tone-${uid}`;

    return (
        <figure onKeyDown={onKey} onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)} onPointerLeave={() => setHover(false)} className="border border-foreground bg-background shadow-[4px_4px_0px_0px_hsl(var(--foreground))]">
            {(levels.length > 1 || hasStatus || hasInner) && (
                <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-foreground px-4 py-2.5 font-mono text-[11px] sm:px-5">
                    <nav aria-label="Diagram level" className="flex flex-wrap items-center gap-1.5">
                        {levels.map((lv, i) => {
                            const name = lv.title ?? "Overview";
                            const last = i === levels.length - 1;
                            return (
                                <span key={i} className="flex items-center gap-1.5">
                                    {i > 0 && <span aria-hidden className="text-foreground/40">/</span>}
                                    {last ? (
                                        <span aria-current="location" className="font-bold">{name}</span>
                                    ) : (
                                        <button type="button" onClick={() => climb(i)} className="underline decoration-foreground/40 underline-offset-4 hover:decoration-foreground">
                                            {name}
                                        </button>
                                    )}
                                </span>
                            );
                        })}
                    </nav>
                    {(hasStatus || hasInner) && (
                        <ul aria-label="Key" className="flex flex-wrap items-center gap-x-4 gap-y-1 text-foreground/70">
                            {hasStatus && (
                                <>
                                    <li className="flex items-center gap-1.5">
                                        <span aria-hidden className="relative h-3 w-4 border border-foreground"><span className="absolute inset-y-0 left-0 w-1 bg-foreground" /></span>
                                        implemented
                                    </li>
                                    <li className="flex items-center gap-1.5">
                                        <span aria-hidden className="tone-soft h-3 w-4 border border-dashed border-foreground" />
                                        designed
                                    </li>
                                </>
                            )}
                            {hasInner && (
                                <li className="flex items-center gap-1.5">
                                    <span aria-hidden className="grid h-3 w-3 place-items-center border border-foreground text-[9px] leading-none">+</span>
                                    has an inside view
                                </li>
                            )}
                        </ul>
                    )}
                </div>
            )}

            <div ref={stage} tabIndex={-1} className="overflow-x-auto outline-none">
                <svg
                    viewBox={`0 0 ${width} ${height}`}
                    role="group"
                    aria-label={`${d.title ?? "System"} diagram`}
                    className="block h-auto w-full text-foreground"
                    style={{ minWidth: `${d.cols * 8.5}rem` }}
                >
                    <defs>
                        <marker id={arrow} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                            <path d="M0 0L8 4L0 8z" fill="currentColor" />
                        </marker>
                        <pattern id={tone} width="6" height="6" patternUnits="userSpaceOnUse">
                            <circle cx="3" cy="3" r="1.05" fill="currentColor" opacity="0.32" />
                        </pattern>
                    </defs>

                    {d.groups?.map((g) => {
                        const b = groupBox(g);
                        return (
                            <g key={g.label} aria-hidden>
                                <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="none" stroke="currentColor" strokeOpacity={0.45} strokeDasharray="2 4" />
                                <text x={b.x + 8} y={b.y + 13} fontSize="10" letterSpacing="0.08em" opacity={0.6} className="fill-current font-mono uppercase">
                                    {g.label}
                                </text>
                            </g>
                        );
                    })}

                    {edges.map((edge) => {
                        const a = byId[edge.from], b = byId[edge.to];
                        if (!a || !b) return null;
                        const { d: path, lx, ly, anchor } = route(a, b);
                        const on = reached.has(a.id) && reached.has(b.id);
                        const lit = selected ? selected === a.id || selected === b.id : true;
                        return (
                            <g key={`${edge.from}-${edge.to}`} opacity={on && lit ? 1 : on ? 0.35 : 0.18} className="transition-opacity duration-300 motion-reduce:transition-none">
                                <path d={path} fill="none" stroke="currentColor" strokeWidth={1.5} strokeDasharray={on ? undefined : "4 4"} markerEnd={`url(#${arrow})`} />
                                {edge.label && (
                                    <text
                                        x={lx}
                                        y={ly}
                                        textAnchor={anchor}
                                        fontSize="10.5"
                                        className="fill-current font-mono"
                                        style={{ stroke: "hsl(var(--background))", strokeWidth: 4, paintOrder: "stroke" }}
                                    >
                                        {edge.label}
                                    </text>
                                )}
                            </g>
                        );
                    })}

                    {d.nodes.map((n) => {
                        const x = nx(n), y = ny(n);
                        if (absent.has(n.id)) {
                            return (
                                <rect key={n.id} x={x} y={y} width={NODE_W} height={NODE_H} fill="none" stroke="currentColor" strokeOpacity={0.3} strokeDasharray="3 5" aria-hidden />
                            );
                        }
                        const ink = current.has(n.id) || selected === n.id;
                        const on = reached.has(n.id);
                        const fg = ink ? "fill-background" : "fill-current";
                        const status = n.status === "implemented" ? ", implemented" : n.status === "designed" ? ", designed, not built yet" : "";
                        const toggle = () => setSelected(selected === n.id ? null : n.id);
                        return (
                            <g
                                key={n.id}
                                role="button"
                                tabIndex={0}
                                aria-pressed={selected === n.id}
                                aria-label={`${n.label}${n.note ? `, ${n.note}` : ""}${status}${n.inner ? ", has an inside view" : ""}`}
                                onClick={toggle}
                                onDoubleClick={() => n.inner && open(n.id)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                        e.preventDefault();
                                        toggle();
                                    }
                                }}
                                opacity={on ? 1 : 0.28}
                                className="group/node cursor-pointer outline-none transition-opacity duration-300 motion-reduce:transition-none [&:focus-visible>rect:first-child]:[stroke-width:3]"
                            >
                                <rect
                                    x={x}
                                    y={y}
                                    width={NODE_W}
                                    height={NODE_H}
                                    stroke="currentColor"
                                    strokeWidth={1.5}
                                    strokeDasharray={n.status === "designed" && !ink ? "5 3" : undefined}
                                    className={`transition-[fill] duration-200 ${ink ? "fill-foreground" : "fill-background group-hover/node:fill-foreground"}`}
                                />
                                {n.status === "designed" && !ink && <rect x={x} y={y} width={NODE_W} height={NODE_H} fill={`url(#${tone})`} className="pointer-events-none group-hover/node:opacity-0" />}
                                {n.status === "implemented" && <rect x={x} y={y} width={6} height={NODE_H} className={`pointer-events-none ${ink ? "fill-background" : "fill-current group-hover/node:fill-background"}`} />}
                                <text x={x + NODE_W / 2 + (n.status === "implemented" ? 3 : 0)} y={y + (n.note ? 27 : 36)} textAnchor="middle" fontSize="13.5" fontWeight={600} className={`pointer-events-none font-display ${fg} ${ink ? "" : "group-hover/node:fill-background"}`}>
                                    {n.label}
                                </text>
                                {n.note && (
                                    <text x={x + NODE_W / 2 + (n.status === "implemented" ? 3 : 0)} y={y + 45} textAnchor="middle" fontSize="10.5" opacity={0.75} className={`pointer-events-none font-mono ${fg} ${ink ? "" : "group-hover/node:fill-background"}`}>
                                        {n.note}
                                    </text>
                                )}
                                {n.inner && (
                                    <g className="pointer-events-none" aria-hidden>
                                        <rect x={x + NODE_W - 14} y={y + NODE_H - 14} width={14} height={14} strokeWidth={1.5} className={ink ? "fill-background stroke-background" : "fill-background stroke-current"} />
                                        <path d={`M${x + NODE_W - 7} ${y + NODE_H - 11}v8M${x + NODE_W - 11} ${y + NODE_H - 7}h8`} strokeWidth={1.5} className="stroke-foreground" />
                                    </g>
                                )}
                                {stop === n.id && (
                                    <g className="pointer-events-none" aria-hidden>
                                        <rect x={x + NODE_W - 11} y={y - 11} width={22} height={22} className="fill-foreground stroke-background" strokeWidth={2} />
                                        <path d={`M${x + NODE_W - 5} ${y - 5}l12 12M${x + NODE_W + 7} ${y - 5}l-12 12`} strokeWidth={2.2} className="stroke-background" />
                                    </g>
                                )}
                            </g>
                        );
                    })}
                    {!still &&
                        edges.map((edge, i) => {
                            // Drawn above the parts, so a token is seen leaving one box and entering the next.
                            // A token travels along an edge while its step is shown in a walk, or along every
                            // lit edge while the figure is hovered. Nothing moves on load.
                            const a = byId[edge.from], b = byId[edge.to];
                            if (!edge.token || !a || !b) return null;
                            const live = active ? current.has(b.id) && reached.has(a.id) : hover && !selected;
                            if (!live) return null;
                            return <Token key={`${edge.from}-${edge.to}-${step}`} path={route(a, b).d} label={edge.token} delay={active ? 0 : (i % 4) * 0.35} />;
                        })}
                </svg>
            </div>
            <p aria-hidden className="border-t border-foreground/25 px-4 py-1.5 font-mono text-[10px] text-foreground/55 sm:hidden">scroll the diagram sideways</p>

            <figcaption className="border-t border-foreground px-4 py-4 sm:px-5">
                <div aria-live="polite" className="min-h-[4.5rem]">
                    {node ? (
                        <>
                            <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                                <span className="font-display text-base font-bold">{node.label}</span>
                                {node.status && (
                                    <span className={`border border-foreground px-1.5 py-px font-mono text-[10px] uppercase tracking-wider ${node.status === "implemented" ? "bg-foreground text-background" : "tone-soft border-dashed"}`}>
                                        {node.status === "implemented" ? "implemented" : "designed, not built yet"}
                                    </span>
                                )}
                            </p>
                            <p className="mt-1 max-w-[70ch] font-read text-sm leading-relaxed text-foreground/80">{node.detail}</p>
                            {node.facts && (
                                <dl className="mt-3 grid max-w-[46rem] gap-px border border-foreground bg-foreground sm:grid-cols-2">
                                    {node.facts.map((f) => (
                                        <div key={f.label} className="bg-background px-3 py-2">
                                            <dt className="font-mono text-[11px] text-foreground/60 [overflow-wrap:anywhere]">{f.label}</dt>
                                            <dd className="mt-0.5 font-display text-base font-bold leading-snug [overflow-wrap:anywhere]">{f.value}</dd>
                                        </div>
                                    ))}
                                    {node.facts.length % 2 === 1 && <div aria-hidden className="hidden bg-background sm:block" />}
                                </dl>
                            )}
                        </>
                    ) : active ? (
                        <>
                            <p className="font-mono text-[11px] text-foreground/55">
                                {active.label}, step {step + 1} of {active.steps.length}
                            </p>
                            <p className="mt-1 max-w-[70ch] font-read text-sm leading-relaxed">{active.steps[step].text}</p>
                        </>
                    ) : (
                        <>
                            <p className="max-w-[70ch] font-read text-sm leading-relaxed text-foreground/80">{d.caption}</p>
                            <p className="mt-1 font-mono text-[11px] text-foreground/55">
                                Press a part to see what it does{hasInner ? ", open one to look inside," : ""} or walk through the flow.
                            </p>
                        </>
                    )}
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                    {node?.inner && (
                        <button type="button" className={lead} onClick={() => open(node.id)} aria-label={`Look inside ${node.label}`}>
                            inside
                        </button>
                    )}
                    {active ? (
                        <>
                            <button type="button" className={control} onClick={() => go(step - 1)} disabled={step === 0} aria-label="Back one step">back</button>
                            <button ref={nextButton} type="button" className={control} onClick={() => go(step + 1)} disabled={step === active.steps.length - 1} aria-label="Next step">next</button>
                            <button type="button" className={`${control} border-transparent underline underline-offset-4`} onClick={() => setWalk(null)} aria-label="Exit the walk and show everything">exit</button>
                        </>
                    ) : (
                        walks.map((w, i) => (
                            <button
                                key={w.id}
                                type="button"
                                className={i === 0 && !node?.inner ? lead : control}
                                onClick={() => startWalk(w.id)}
                                aria-label={w.button ? `${w.button}: ${w.label}` : undefined}
                            >
                                {w.button ?? w.label}
                            </button>
                        ))
                    )}
                    {levels.length > 1 && !active && (
                        <button type="button" className={`${control} border-transparent underline underline-offset-4`} onClick={() => climb(levels.length - 2)} aria-label={`Up: back to ${levels[levels.length - 2].title ?? "overview"}`}>
                            up
                        </button>
                    )}
                </div>
            </figcaption>
        </figure>
    );
}

/**
 * A small labelled packet of data riding along an edge: ink box, paper text, square corners.
 * It fades in at the start of the wire, travels to the end, fades out and waits before going again.
 */
function Token({ path, label, delay }: { path: string; label: string; delay: number }) {
    const motion = useRef<SVGAnimateMotionElement>(null);
    const fade = useRef<SVGAnimateElement>(null);
    useEffect(() => {
        const t = window.setTimeout(() => {
            motion.current?.beginElement();
            fade.current?.beginElement();
        }, delay * 1000);
        return () => window.clearTimeout(t);
    }, [delay]);
    const w = label.length * 6.2 + 10;
    return (
        <g aria-hidden className="pointer-events-none" opacity={0}>
            <rect x={-w / 2} y={-8.5} width={w} height={17} strokeWidth={1.5} className="fill-foreground stroke-background" />
            <text y={3.6} textAnchor="middle" fontSize="10.5" className="fill-background font-mono">
                {label}
            </text>
            <animateMotion ref={motion} begin="indefinite" dur="1.8s" repeatCount="indefinite" path={path} calcMode="linear" keyPoints="0;1;1" keyTimes="0;0.7;1" />
            <animate ref={fade} attributeName="opacity" begin="indefinite" dur="1.8s" repeatCount="indefinite" values="0;1;1;0;0" keyTimes="0;0.08;0.64;0.72;1" />
        </g>
    );
}
