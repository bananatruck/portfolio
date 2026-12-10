"use client";

import { useEffect, useState } from "react";
import { identity } from "@/lib/profile";

/** Kesh's local time, so a visitor knows whether it is a sane hour to write. */
export function LocalTime({ className }: { className?: string }) {
    const [time, setTime] = useState<string | null>(null);

    useEffect(() => {
        const format = () =>
            setTime(new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: identity.timeZone }).format(new Date()));
        format();
        const id = setInterval(format, 30_000);
        return () => clearInterval(id);
    }, []);

    return (
        <span className={className}>
            {time ? `${time} PT, ` : ""}
            {identity.place}
        </span>
    );
}
