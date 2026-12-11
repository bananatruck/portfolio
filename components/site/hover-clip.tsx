"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A short clip of the project that plays over the cover while the card is hovered or has
 * keyboard focus. Nothing downloads until the first hover or focus, it fades in only once it
 * can play, and it never runs under reduced motion or on touch-only screens.
 */
export function HoverClip({ src }: { src: string }) {
    const ref = useRef<HTMLVideoElement>(null);
    const [shown, setShown] = useState(false);

    useEffect(() => {
        const video = ref.current;
        const card = video?.closest("a");
        if (!video || !card) return;
        const pointer = window.matchMedia("(any-hover: hover) and (any-pointer: fine)");
        const still = window.matchMedia("(prefers-reduced-motion: reduce)");
        let active = false;

        const play = () => {
            if (!pointer.matches || still.matches) return;
            active = true;
            if (!video.getAttribute("src")) {
                video.src = src;
                video.load();
            }
            video.play().catch(() => {});
        };
        const stop = () => {
            active = false;
            setShown(false);
            video.pause();
            if (video.readyState > 0) video.currentTime = 0;
        };
        const onPlaying = () => {
            if (active) setShown(true);
        };

        card.addEventListener("pointerenter", play);
        card.addEventListener("pointerleave", stop);
        card.addEventListener("focus", play);
        card.addEventListener("blur", stop);
        video.addEventListener("playing", onPlaying);
        return () => {
            card.removeEventListener("pointerenter", play);
            card.removeEventListener("pointerleave", stop);
            card.removeEventListener("focus", play);
            card.removeEventListener("blur", stop);
            video.removeEventListener("playing", onPlaying);
        };
    }, [src]);

    return (
        <video
            ref={ref}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden
            tabIndex={-1}
            className={`absolute inset-0 z-[1] h-full w-full object-cover object-top transition-opacity duration-200 ${shown ? "opacity-100" : "opacity-0"}`}
        />
    );
}
