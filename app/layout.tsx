import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Press_Start_2P, Space_Grotesk, Zen_Antique } from "next/font/google";
import { Providers } from "./providers";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import Script from "next/script";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const jetbrainsMono = JetBrains_Mono({
    subsets: ["latin"],
    variable: "--font-mono",
});
const spaceGrotesk = Space_Grotesk({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700"],
    variable: "--font-display",
});
// Kesh's name, and only his name: an antique mincho, the lettering of a manga title page.
const zenAntique = Zen_Antique({
    subsets: ["latin"],
    weight: "400",
    variable: "--font-name",
    display: "swap",
});
// Only the secret game uses this, so keep it out of the preload set — it's
// fetched if and when the easter egg is opened.
const pressStart = Press_Start_2P({
    subsets: ["latin"],
    weight: "400",
    variable: "--font-pixel",
    display: "swap",
    preload: false,
});

export const metadata: Metadata = {
    metadataBase: new URL("https://keshavjindal.dev"),
    title: "Kesh",
    description: "Keshav Jindal, a full stack and systems engineer in Long Beach who also does ML research.",
    icons: {
        icon: [
            { url: '/favicon.png', type: 'image/png' },
            { url: '/favicon.ico', type: 'image/x-icon' },
        ],
        shortcut: '/favicon.png',
        apple: '/apple-touch-icon.png',
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`${inter.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} ${zenAntique.variable} ${pressStart.variable} font-sans antialiased bg-background text-foreground selection:bg-primary/20`}>
                <Script src="/kesh-cursor.js" strategy="afterInteractive" />
                <Providers>
                    <div className="relative flex min-h-screen flex-col bg-background">
                        <Header />
                        <main className="flex-1">{children}</main>
                        <Footer />
                    </div>
                </Providers>
            </body>
        </html>
    );
}
