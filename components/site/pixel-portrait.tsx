"use client";

import { useEffect, useRef } from "react";

const RADIUS = 14;
const PUSH = 5;

/**
 * The portrait as loose pixels. Under the pointer they drift out of the way,
 * then settle back where they belong.
 */
export function PixelPortrait({ src, width, height, alt }: { src: string; width: number; height: number; alt: string }) {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = ref.current;
        const ctx = canvas?.getContext("2d", { willReadFrequently: true });
        if (!canvas || !ctx) return;

        const dots: { x: number; y: number; dx: number; dy: number }[] = [];
        let frame = 0, px = -99, py = -99, over = false;

        const draw = () => {
            frame = 0;
            ctx.fillStyle = "#000";
            ctx.fillRect(0, 0, width, height);
            ctx.fillStyle = "#fff";
            let moving = false;
            for (const d of dots) {
                let tx = 0, ty = 0;
                if (over) {
                    const ox = d.x - px, oy = d.y - py;
                    const dist = Math.hypot(ox, oy) || 1;
                    if (dist < RADIUS) {
                        const force = (1 - dist / RADIUS) * PUSH;
                        tx = (ox / dist) * force;
                        ty = (oy / dist) * force;
                    }
                }
                d.dx += (tx - d.dx) * 0.16;
                d.dy += (ty - d.dy) * 0.16;
                if (Math.abs(d.dx) > 0.04 || Math.abs(d.dy) > 0.04) moving = true;
                ctx.fillRect(Math.round(d.x + d.dx), Math.round(d.y + d.dy), 1, 1);
            }
            if (over || moving) frame = requestAnimationFrame(draw);
        };
        const wake = () => { if (!frame) frame = requestAnimationFrame(draw); };

        const img = new Image();
        img.onload = () => {
            ctx.drawImage(img, 0, 0, width, height);
            const data = ctx.getImageData(0, 0, width, height).data;
            for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) if (data[(y * width + x) * 4] > 127) dots.push({ x, y, dx: 0, dy: 0 });
            draw();
        };
        img.src = src;

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const move = (e: PointerEvent) => {
            const box = canvas.getBoundingClientRect();
            px = ((e.clientX - box.left) / box.width) * width;
            py = ((e.clientY - box.top) / box.height) * height;
            over = true;
            wake();
        };
        const leave = () => { over = false; wake(); };
        canvas.addEventListener("pointermove", move);
        canvas.addEventListener("pointerleave", leave);
        return () => {
            cancelAnimationFrame(frame);
            canvas.removeEventListener("pointermove", move);
            canvas.removeEventListener("pointerleave", leave);
        };
    }, [src, width, height]);

    return <canvas ref={ref} width={width} height={height} role="img" aria-label={alt} className="pixelated block h-auto w-full bg-black" />;
}
