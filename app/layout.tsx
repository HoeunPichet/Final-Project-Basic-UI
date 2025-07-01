import type { Metadata, Viewport } from "next";
import "@/style/globals.css";
import { satoshi, kantumruyPro } from "@/lib/font";
import { Toaster } from "@/components/ui/sonner";
import SessionWrapper from "@/context/SessionProvider";
import Providers from "@/components/feature/progress/providers";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import GlobalNotificationPermission from "@/components/feature/onesignal/global-notification-permission";

const siteUrl = new URL(process.env.SITE_URL || "http://localhost:3000");

// Define default metadata that applies to all pages
export const metadata: Metadata = {
    // Basic metadata
    title: {
        template: "%s | SelaMonty",
        default: "SelaMonty | Explore Art, Science & History Virtually",
    },
    description:
        "Experience art, science and artifacts from around the world in our interactive digital museum. Explore 3D artifacts, virtual tours, and curated collections from Cambodia and beyond.",

    // Content type and encoding
    metadataBase: siteUrl,
    manifest: "/manifest.json",

    // Open Graph metadata for social sharing
    openGraph: {
        title: "SelaMonty | Digital Museum Experience",
        description:
            "Explore world-class art, science and historical artifacts in our immersive digital museum experience. Discover Cambodian heritage and global culture.",
        url: siteUrl,
        siteName: "SelaMonty",
        type: "website",
        locale: "en_US",
        images: [
            {
                url: `${siteUrl}/logo.jpg`, // Create a dedicated OG image
                width: 1200,
                height: 630,
                alt: "SelaMonty Digital Museum - 3D Artifacts Experience",
                type: "image/jpeg",
            },
            {
                url: `${siteUrl}/logo.png`,
                width: 800,
                height: 800,
                alt: "SelaMonty Digital Museum Logo",
                type: "image/png",
            },
        ],
    },

    alternates: {
        canonical: siteUrl.toString(),
        languages: {
            en: `${siteUrl}/en`,
            km: `${siteUrl}/km`,
        },
    },

    // Twitter card metadata
    twitter: {
        card: "summary_large_image",
        title: "SelaMonty - Digital Museum | 3D Artifacts",
        description:
            "Explore world-class art, science and historical artifacts in our immersive digital museum experience",
        creator: "@btbteam",
        site: "@btbteam",
        images: [
            {
                url: `${siteUrl}/logo.png`, // Create a dedicated Twitter card image
                alt: "SelaMonty Digital Museum - 3D Artifacts Experience",
            },
        ],
    },

    // Verification with search engines
    verification: {
        google: process.env.GOOGLE_VERIFICATION_CODE!,
        other: {
            "msvalidate.01": process.env.MS_VERIFICATION_CODE!,
        },
    },

    // Application icons
    icons: {
        icon: [
            { url: "/logo.svg", sizes: "16x16", type: "image/svg+xml" },
            { url: "/logo.svg", sizes: "32x32", type: "image/svg+xml" },
            { url: "/logo.svg", sizes: "96x96", type: "image/svg+xml" },
        ],
        shortcut: "/logo.svg",
        apple: [{ url: "/logo.svg", sizes: "180x180", type: "image/svg+xml" }],
        other: [
            {
                rel: "mask-icon",
                url: "/logo.svg",
                color: "#5bbad5",
            },
        ],
    },

    // Robots metadata
    robots: {
        index: true,
        follow: true,
        nocache: false,
        googleBot: {
            index: true,
            follow: true,
            noimageindex: false,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },

    // App information
    category: "Education",
    classification: "Museum",
    applicationName: "SelaMonty",
    authors: [
        { name: "BTB Class Team", url: `${siteUrl}/about-us` },
        { name: "SelaMonty Development Team" },
    ],
    creator: "BTB Class Team",
    publisher: "SelaMonty",
    generator: "Next.js",
    referrer: "origin-when-cross-origin",

    keywords: [
        // Khmer keywords
        "សិលាមន្ទីរ",
        "សិលាមន្ទីរឌីជីថល",
        "សំណង់បុរាណ",
        "វប្បធម៌ខ្មែរ",

        // English keywords
        "selamonty",
        "sela monty",
        "digital museum",
        "virtual museum",
        "cambodia museum",
        "khmer museum",
        "3D artifacts",
        "online art gallery",
        "interactive history",
        "cultural heritage",
        "virtual museum tour",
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
        "modern art cambodia",
        "museum technology",
        "immersive experience",
        "cultural education",
        "digital heritage",
        "online exhibition",
    ],

    other: {
        "apple-mobile-web-app-capable": "yes",
        "apple-mobile-web-app-status-bar-style": "black-translucent",
        "apple-mobile-web-app-title": "SelaMonty",
        "format-detection": "telephone=no",
        "mobile-web-app-capable": "yes",
        "msapplication-TileImage": "/logo.png",
        "msapplication-config": "/browserconfig.xml",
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
    viewportFit: "cover",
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

    // Enhanced structured data
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "Museum",
        "@id": `${siteUrl}/#museum`,
        name: "SelaMonty",
        alternateName: "សិលាមន្ទីរ",
        description:
            "Digital museum featuring art, science and historical artifacts from Cambodia and around the world",
        url: siteUrl.toString(),
        logo: {
            "@type": "ImageObject",
            url: `${siteUrl}/logo.png`,
            width: 400,
            height: 400,
        },
        image: `${siteUrl}/card/national-museum.jpg`,
        address: {
            "@type": "PostalAddress",
            addressCountry: "Cambodia",
            addressLocality: "Phnom Penh",
        },
        contactPoint: {
            "@type": "ContactPoint",
            contactType: "Customer Service",
            availableLanguage: ["English", "Khmer", "Korean"],
            url: `${siteUrl}/about-us`,
        },
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            category: "Digital Museum Access",
        },
        hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Digital Museum Collections",
            itemListElement: [
                {
                    "@type": "Offer",
                    itemOffered: {
                        "@type": "Product",
                        name: "3D Artifacts Experience",
                        description:
                            "Interactive 3D viewing of historical artifacts",
                    },
                },
                {
                    "@type": "Offer",
                    itemOffered: {
                        "@type": "Product",
                        name: "Virtual Museum Tours",
                        description:
                            "Guided virtual tours of museum collections",
                    },
                },
            ],
        },
        audience: {
            "@type": "EducationalAudience",
            educationalRole: "student",
        },
        educationalUse: [
            "Cultural Education",
            "Historical Research",
            "Art Appreciation",
        ],
        inLanguage: ["en", "km", "ko"],
        sameAs: [
            // Add your social profiles when available
            // "https://facebook.com/selamonty",
            // "https://twitter.com/btbteam",
            // "https://instagram.com/selamonty",
        ],
    };

    // Organization structured data
    const organizationData = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "SelaMonty",
        url: siteUrl.toString(),
        logo: `${siteUrl}/logo.png`,
        description:
            "Digital museum platform preserving and showcasing cultural heritage through technology",
        foundingDate: "2025",
        foundingLocation: {
            "@type": "Place",
            name: "Cambodia",
        },
        knowsAbout: [
            "Digital Museum Technology",
            "Cultural Heritage Preservation",
            "3D Artifact Digitization",
            "Virtual Museum Tours",
            "Cambodian History",
            "Southeast Asian Culture",
        ],
    };

    return (
        <html lang={locale} dir="ltr">
            <head>
                {/* Preconnect to external domains */}
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin="anonymous"
                />
                <link rel="preconnect" href="https://cdn.onesignal.com" />

                {/* DNS prefetch for performance */}
                <link
                    rel="dns-prefetch"
                    href="https://www.google-analytics.com"
                />

                {/* OneSignal Configuration - Prevent Auto-Init */}
                {/* <script
                    dangerouslySetInnerHTML={{
                        __html: `
                            window.OneSignal = window.OneSignal || [];
                            window.OneSignal.push(function() {
                                console.log("🔔 OneSignal SDK loaded, preventing auto-initialization");
                            });
                        `
                    }}
                /> */}

                {/* OneSignal SDK */}
                <script
                    src="https://cdn.onesignal.com/sdks/OneSignalSDK.js"
                    async
                    defer
                    data-init="false"
                    data-auto-init="false"
                />

                {/* Enhanced structured data */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(structuredData),
                    }}
                />

                {/* Organization structured data */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(organizationData),
                    }}
                />

                {/* Additional meta tags for better SEO */}
                <meta
                    name="robots"
                    content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
                />
                <meta name="googlebot" content="index, follow" />
                <meta name="bingbot" content="index, follow" />
                <meta name="revisit-after" content="1 day" />
                <meta name="rating" content="general" />
                <meta name="distribution" content="global" />
                <meta name="language" content={locale} />
                <meta name="geo.region" content="KH" />
                <meta name="geo.country" content="Cambodia" />
                <meta name="ICBM" content="11.5564, 104.9282" />
                <meta name="DC.title" content="SelaMonty - Digital Museum" />
                <meta name="DC.creator" content="BTB Class Team" />
                <meta
                    name="DC.subject"
                    content="Digital Museum, Cultural Heritage, Cambodia"
                />
                <meta
                    name="DC.description"
                    content="Interactive digital museum showcasing art, science and historical artifacts"
                />
            </head>
            <SessionWrapper>
                <body className={`text-p1 bg-white ${fontClassName}`}>
                    <NextIntlClientProvider messages={messages} locale={locale}>
                        <Providers>{children}</Providers>
                        <GlobalNotificationPermission
                            appId={process.env.NEXT_PUBLIC_ONESIGNAL_APP_ID!}
                            showForRoles={["ADMIN", "MUSEUM_OWNER", "VISITOR"]}
                            autoRequestDelay={3000}
                        />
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
