"use client";

import { ThemeProvider } from "next-themes";
import { PageTransitions } from "@/components/site/page-transitions";

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        // storageKey is versioned so devices holding an older saved "dark"
        // preference fall back to the light default on their next visit.
        <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem={false}
            storageKey="theme-light-default"
        >
            <PageTransitions />
            {children}
        </ThemeProvider>
    );
}

