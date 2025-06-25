import type { Metadata, Viewport } from "next";
import "@/style/globals.css";
import { satoshi, kantumruyPro } from "@/lib/font";
import { Toaster } from "@/components/ui/sonner";
import SessionWrapper from "@/context/SessionProvider";
import Providers from "@/components/feature/progress/providers";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";

const siteUrl = new URL(process.env.SITE_URL || "http://localhost:3000");

// Define default metadata that applies to all pages
export const metadata: Metadata = {
    // Basic metadata
    title: {
        template: "%s | SelaMonty",
        default: "SelaMonty | Explore Art, Science & History Virtually",
    },
    description:
        "Experience art, science and artifacts from around the world in our interactive digital museum. Explore 3D artifacts, and curated collections.",

    // Content type and encoding
    metadataBase: siteUrl,
    manifest: "/manifest.json",

    // Open Graph metadata for social sharing
    openGraph: {
        title: "SelaMonty",
        description:
            "Explore world-class art, science and historical artifacts in our immersive digital museum experience",
        url: siteUrl,
        siteName: "SelaMonty",
        type: "website",
        images: [
            {
                url: '/logo.png',
                width: 1200,
                height: 630,
                alt: 'SelaMonty Digital Museum - 3D Artifacts Experience',
            },
            {
                url: '/logo.png',
                width: 600,
                height: 600,
                alt: 'SelaMonty Digital Museum',
            },
        ],
    },

    alternates: {
        canonical: siteUrl.toString(),
    },

    // Twitter card metadata
    twitter: {
        card: "summary_large_image",
        title: "Digital Museum | 3D Artifacts",
        description:
            "Explore world-class art, science and historical artifacts in our immersive digital museum experience",
        creator: "@btbteam",
        images: ["/logo.svg"],
    },

    // Verfication with browser
    verification: {
        google: `${process.env.GOOGLE_VERIFICATION_CODE}`,
        other: {
            "msvalidate.01": `${process.env.MS_VERIFICATION_CODE}`,
        },
    },

    // Application icon
    icons: {
        icon: "/logo.svg",
        shortcut: "/logo.svg",
        apple: "/logo.svg",
    },

    // Robots metadata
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

    // App information'
    category: "Education",
    classification: "Museum",
    applicationName: "Sela Monty",
    authors: [{ name: "BTB Class Team", url: `${siteUrl}/about-us` }, { name: "SelaMonty Team" }],
    generator: "Next.js",
    keywords: [
        "សិលាមន្ទីរ",
        "selamonty",
        "sela monty",
        "digital museum",
        "cambodia museum",
        "khmer museum",
        "3D artifacts",
        "online art gallery",
        "interactive history",
        "cultural heritage", "virtual museum tour",
        "cambodian artifacts",
        "digital art collection",
        "museum online",
        "cultural preservation",
        "heritage site",
        "archaeological finds",
        "historical artifacts",
        "art exhibition online",
        "educational resources",
        "phnom penh museum",
        "southeast asian culture",
        "angkor artifacts",
        "traditional art",
        "modern art cambodia"
    ],

    other: {
        "apple-mobile-web-app-capable": "yes",
        "apple-mobile-web-app-status-bar-style": "black-translucent",
        "format-detection": "telephone=no",
        "mobile-web-app-capable": "yes",
        "msapplication-TileColor": "#ffffff",
        "theme-color": "#ffffff",
    },
};

// Viewport settings
export const viewport: Viewport = {
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#ffffff" },
        { media: "(prefers-color-scheme: dark)", color: "#0d1117" },
    ],
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
};

// Function to determine which font to use based on locale
function getFontClassName(locale: string): string {
    // Use Kantumruy Pro for Khmer locale, Satoshi for others
    switch (locale) {
        case "km": // Khmer
        case "kh": // Alternative Khmer code
            return kantumruyPro.className;
        case "en":
        default:
            return satoshi.className;
    }
}

export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    // Get the current locale
    const locale = await getLocale();
    const messages = await getMessages();

    // Get the appropriate font class based on locale
    const fontClassName = getFontClassName(locale);

    return (
        <html lang={locale}>
            <head>
                {/* OneSignal SDK - MOVED HERE INSIDE HEAD */}
                <script
                    src="https://cdn.onesignal.com/sdks/OneSignalSDK.js"
                    async
                ></script>

                {/* Existing structured data */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "Museum",
                            name: "SelaMonty",
                            description:
                                "Digital museum featuring art, science and historical artifacts",
                            url: siteUrl.toString(),
                            logo: `${siteUrl}/logo.png`,
                            sameAs: [
                                // "https://twitter.com/btbteam",
                                // Add other social profiles if available
                            ],
                        }),
                    }}
                />
            </head>
            <SessionWrapper>
                <body className={`text-p1 bg-white ${fontClassName}`}>
                    <NextIntlClientProvider messages={messages} locale={locale}>
                        <Providers>{children}</Providers>
                    </NextIntlClientProvider>
                    <Toaster
                        position="top-right"
                        expand={true}
                        richColors={true}
                    />
                </body>
            </SessionWrapper>
        </html>
    );
}
