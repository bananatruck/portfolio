// Coffee chat settings. There is no backend: picking a time opens the visitor's
// own email app with the time filled in, so nothing about them is stored here.
//
// PLACEHOLDER HOURS: set these to the times you can actually meet.

export const coffeeChat = {
    minutes: 30,
    where: "video, or in person around Long Beach",
    timeZone: "America/Los_Angeles",
    timeZoneLabel: "Pacific time",
    /** How many days ahead a visitor can pick, starting tomorrow. */
    daysAhead: 14,
    /** 0 is Sunday. Start times per weekday, 24 hour clock. A missing day is unavailable. */
    hours: {
        1: ["17:00", "17:30", "18:00"],
        2: ["17:00", "17:30", "18:00"],
        3: ["17:00", "17:30", "18:00"],
        4: ["17:00", "17:30", "18:00"],
        5: ["16:00", "16:30", "17:00"],
        6: ["11:00", "11:30", "12:00"],
    } as Record<number, string[]>,
};

export type ChatDay = {
    /** YYYY-MM-DD in the chat's time zone. */
    key: string;
    day: number;
    weekday: number;
    month: string;
    label: string;
    slots: string[];
};

const pad = (n: number) => String(n).padStart(2, "0");

/** Calendar days from tomorrow, in the chat's time zone, whatever zone the visitor is in. */
export function upcomingDays(now: Date): ChatDay[] {
    const parts = new Intl.DateTimeFormat("en-US", { timeZone: coffeeChat.timeZone, year: "numeric", month: "numeric", day: "numeric" })
        .formatToParts(now)
        .reduce<Record<string, number>>((acc, p) => (p.type === "literal" ? acc : { ...acc, [p.type]: Number(p.value) }), {});
    const days: ChatDay[] = [];
    for (let i = 1; i <= coffeeChat.daysAhead; i++) {
        // Noon UTC keeps the date stable while we only read its calendar fields.
        const d = new Date(Date.UTC(parts.year, parts.month - 1, parts.day + i, 12));
        const weekday = d.getUTCDay();
        days.push({
            key: `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`,
            day: d.getUTCDate(),
            weekday,
            month: d.toLocaleDateString("en-US", { month: "long", timeZone: "UTC" }),
            label: d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" }),
            slots: coffeeChat.hours[weekday] ?? [],
        });
    }
    return days;
}

export function formatSlot(slot: string): string {
    const [h, m] = slot.split(":").map(Number);
    return `${h % 12 || 12}:${pad(m)} ${h < 12 ? "AM" : "PM"}`;
}

/** The email a visitor sends to ask for a time. Only fixed text and the chosen slot go in. */
export function chatMailto(email: string, day: ChatDay, slot: string): string {
    const when = `${day.label} at ${formatSlot(slot)} ${coffeeChat.timeZoneLabel}`;
    const subject = `Coffee chat: ${when}`;
    const body = `Hi Kesh,\n\nCould we do a ${coffeeChat.minutes} minute coffee chat on ${when}?\n\nA bit about me and what I'd like to talk about:\n\n`;
    return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
