import type { Metadata } from "next";
import { Inter, Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import DynamicScrollbar from "@/components/DynamicScrollbar";
import StructuredData from "@/components/StructuredData";
import ClientLayout from "@/components/ClientLayout";
import { Analytics } from "@vercel/analytics/react";

const bodyFont = Inter({ subsets: ["latin"], variable: "--font-body" });
const displayFont = Space_Grotesk({
    subsets: ["latin"],
    variable: "--font-display",
});
const monoFont = IBM_Plex_Mono({
    subsets: ["latin"],
    weight: ["400", "600"],
    variable: "--font-mono",
});

const siteUrl = "https://www.innobotsfll.com";
const siteName = "65637 Innobots";
const siteDescription =
    "A best-in-state fll team focused on bringing the cutting edge of robotics to student engineers.";

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: {
        default: "65637 Innobots",
        template: "%s | 65637 Innobots",
    },
    description: siteDescription,
    keywords: [
        "FLL",
        "Robotics",
        "Innobots",
        "Team 65637",
        "Waukee",
        "Iowa",
        "65637",
        "FIRST LEGO League",
        "STEM",
        "Engineering",
        "Technology",
        "Robotics Competition",
        "High School Robotics",
        "Waukee Northwest Robotics",
        "FLL Robotics Team",
        "STEM Education",
        "Robotics Club",
    ],
    authors: [{ name: "FLL Team 65637 Innobots" }],
    creator: "FLL Team 65637 Innobots",
    publisher: "FLL Team 65637 Innobots",
    formatDetection: {
        email: false,
        address: false,
        telephone: false,
    },
    openGraph: {
        type: "website",
        locale: "en_US",
        url: siteUrl,
        title: siteName,
        description: siteDescription,
        siteName: "65637 Innobots",
        images: [
            {
                url: "/images/logo.svg",
                width: 1200,
                height: 630,
                alt: "Innobots Logo",
            },
            {
                url: "/images/logo.svg",
                width: 1200,
                height: 1200,
                alt: "Innobots Logo",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: siteName,
        description: siteDescription,
        creator: "@innobots_fll65637",
        images: ["/images/og-image.png"],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    manifest: "/manifest.json",
    alternates: {
        canonical: siteUrl,
    },
    category: "Robotics",
    classification: "Robotics Team Website",
    other: {
        "theme-color": "#010101",
        "color-scheme": "dark",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            data-scroll-behavior="smooth"
            className={`${bodyFont.variable} ${displayFont.variable} ${monoFont.variable}`}
        >
            <head>
                {/* Preload critical custom font */}
                <link
                    rel="preload"
                    href="/fonts/Top Show.otf"
                    as="font"
                    type="font/otf"
                    crossOrigin="anonymous"
                />
                {/* DNS Prefetch & Preconnect for external resources */}
                <link rel="dns-prefetch" href="https://api.ftcscout.org" />
                <link
                    rel="preconnect"
                    href="https://api.ftcscout.org"
                    crossOrigin="anonymous"
                />
            </head>
            <body className="font-sans antialiased text-white">
                <StructuredData />
                <DynamicScrollbar />
                <div className="global-bg" aria-hidden="true" />
                <Navigation />
                <ClientLayout>
                    <main
                        className="relative z-10"
                        style={{ paddingTop: "4.5rem" }}
                    >
                        {children}
                    </main>
                    <Footer />
                </ClientLayout>
                <Analytics />
            </body>
        </html>
    );
}
