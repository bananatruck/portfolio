"use client";

import { ThemeProvider } from "next-themes";
import { PageTransitions } from "@/components/site/page-transitions";

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        // Dark is the default. The storage key is versioned so a device that saved
        // a theme under the old light default starts from dark on its next visit.
        <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem={false}
            storageKey="theme-dark-default-2"
        >
            <PageTransitions />
            {children}
        </ThemeProvider>
    );
}

