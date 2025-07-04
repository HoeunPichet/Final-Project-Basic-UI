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
const siteName = "SelaMonty";
const siteDescription = "Experience art, science and artifacts from around the world in our interactive digital museum.";

// Define default metadata that applies to all pages
export const metadata: Metadata = {
    // Basic metadata
    title: {
        template: "%s | SelaMonty",
        default: "SelaMonty | Explore Art, Science & History Virtually",
    },
    description: siteDescription,
    metadataBase: siteUrl,
    manifest: "/manifest.json",

    // Open Graph metadata for social sharing
    openGraph: {
        type: "website",
        locale: "en_US",
        url: siteUrl,
        siteName,
        title: "SelaMonty | Digital Museum Experience",
        description:
            "Explore world-class art, science and historical artifacts in our immersive digital museum experience. Discover Cambodian heritage and global culture.",
        images: [
            {
                url: `${siteUrl}/banner/angkor-museum.jpg`,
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
                url: `${siteUrl}/banner/angkor-museum.jpg`,
                alt: "SelaMonty Digital Museum - 3D Artifacts Experience",
            },
        ],
    },

    // Language alternates
    alternates: {
        canonical: siteUrl.toString(),
        languages: {
            en: `${siteUrl}/en`,
            km: `${siteUrl}/km`,
            ko: `${siteUrl}/ko`,
        },
    },

    // Verification with search engines
    verification: {
        google: process.env.GOOGLE_VERIFICATION_CODE!,
        other: {
            "msvalidate.01": process.env.MS_VERIFICATION_CODE!,
        },
    },

    // Application icons with proper sizes
    icons: {
        icon: [
            { url: "/logo.png", sizes: "16x16", type: "image/png" },
            { url: "/logo.png", sizes: "32x32", type: "image/png" },
            { url: "/logo.png", sizes: "48x48", type: "image/png" },
            { url: "/logo.png", sizes: "96x96", type: "image/png" },
        ],
        shortcut: "/logo.png",
        apple: [{ url: "/logo.png", sizes: "180x180", type: "image/png" }],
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
    applicationName: siteName,
    authors: [
        { name: "BTB Class Team", url: `${siteUrl}/about-us` },
        { name: "SelaMonty Development Team" },
    ],
    creator: "BTB Class Team",
    publisher: siteName,
    generator: "Next.js",
    referrer: "origin-when-cross-origin",

    // Enhanced keywords for better SEO
    keywords: [
        // Khmer keywords
        "សិលាមន្ទីរ",
        "សិលាមន្ទីរឌីជីថល",
        "សំណង់បុរាណ",
        "វប្បធម៌ខ្មែរ",
        "ប្រាសាទអង្គរ",
        "វត្ថុបុរាណ",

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
        "virtual reality museum",
        "augmented reality artifacts",
        "cambodian history",
        "khmer empire",
        "angkor wat",
        "cultural tourism",
        "digital preservation",
        "museum digitization",
        "interactive learning",
        "cultural exchange",
        "heritage conservation",
    ],

    // Additional meta tags
    other: {
        "apple-mobile-web-app-capable": "yes",
        "apple-mobile-web-app-title": siteName,
        "format-detection": "telephone=no",
        "mobile-web-app-capable": "yes",
        "msapplication-TileImage": "/logo.png",
        "msapplication-config": "/browserconfig.xml",
        "theme-color": "#ffff00",
    },
};

// Enhanced viewport settings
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
    switch (locale) {
        case "km":
        case "kh":
            return kantumruyPro.className;
        case "en":
        default:
            return satoshi.className;
    }
}

// FIXED: Enhanced structured data with proper Product schema
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function generateStructuredData(locale: string) {
    const baseUrl = siteUrl.toString();

    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Museum",
                "@id": `${baseUrl}/#museum`,
                name: "SelaMonty",
                alternateName: "សិលាមន្ទីរ",
                description:
                    "Digital museum featuring art, science and historical artifacts from Cambodia and around the world",
                url: baseUrl,
                logo: {
                    "@type": "ImageObject",
                    url: `${baseUrl}/logo.png`,
                    width: 400,
                    height: 400,
                },
                image: {
                    "@type": "ImageObject",
                    url: `${baseUrl}/banner/angkor-museum.jpg`,
                    width: 1200,
                    height: 630,
                    caption: "SelaMonty Digital Museum Experience",
                },
                address: {
                    "@type": "PostalAddress",
                    addressCountry: "Cambodia",
                    addressLocality: "Phnom Penh",
                },
                contactPoint: {
                    "@type": "ContactPoint",
                    contactType: "Customer Service",
                    availableLanguage: ["English", "Khmer", "Korean"],
                    url: `${baseUrl}/about-us`,
                },
                // FIXED: Removed problematic hasOfferCatalog with Product items
                // Museums don't typically sell products, so we use different schema
                hasMap: false,
                isAccessibleForFree: true,
                openingHours: "24/7",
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
                sameAs: ["https://facebook.com/selamonty"],
                // FIXED: Use Service instead of Product for museum offerings
                makesOffer: [
                    {
                        "@type": "Offer",
                        itemOffered: {
                            "@type": "Service",
                            name: "Virtual Museum Tours",
                            description:
                                "Guided virtual tours of museum collections showcasing Cambodian heritage and global artifacts",
                            provider: {
                                "@id": `${baseUrl}/#museum`,
                            },
                            serviceType: "Educational Tour",
                            audience: {
                                "@type": "EducationalAudience",
                            },
                        },
                        price: "0",
                        priceCurrency: "USD",
                        availability: "https://schema.org/InStock",
                        validFrom: "2025-01-01",
                        url: `${baseUrl}/museum`,
                    },
                    {
                        "@type": "Offer",
                        itemOffered: {
                            "@type": "Service",
                            name: "3D Artifacts Experience",
                            description:
                                "Interactive 3D viewing experience of historical artifacts with detailed information and virtual reality capabilities",
                            provider: {
                                "@id": `${baseUrl}/#museum`,
                            },
                            serviceType: "Interactive Experience",
                            audience: {
                                "@type": "EducationalAudience",
                            },
                        },
                        price: "0",
                        priceCurrency: "USD",
                        availability: "https://schema.org/InStock",
                        validFrom: "2025-01-01",
                        url: `${baseUrl}/museum`,
                    },
                ],
            },
            {
                "@type": "Organization",
                "@id": `${baseUrl}/#organization`,
                name: "SelaMonty",
                url: baseUrl,
                logo: {
                    "@type": "ImageObject",
                    url: `${baseUrl}/logo.png`,
                    width: 400,
                    height: 400,
                },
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
                sameAs: ["https://facebook.com/selamonty"],
            },
            {
                "@type": "WebSite",
                "@id": `${baseUrl}/#website`,
                url: baseUrl,
                name: siteName,
                description: siteDescription,
                publisher: {
                    "@id": `${baseUrl}/#organization`,
                },
                potentialAction: {
                    "@type": "SearchAction",
                    target: {
                        "@type": "EntryPoint",
                        urlTemplate: `${baseUrl}/search?q={search_term_string}`,
                    },
                    "query-input": "required name=search_term_string",
                },
                inLanguage: ["en", "km", "ko"],
            },
        ],
    };
}

// FIXED: Corrected breadcrumb structure
function generateBreadcrumbData() {
    const baseUrl = siteUrl.toString();

    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: `${baseUrl}/`,
            },
            {
                "@type": "ListItem",
                position: 2,
                name: "Museum", // Fixed typo from "Musuem"
                item: `${baseUrl}/museum`,
            },
            {
                "@type": "ListItem",
                position: 3,
                name: "Events", // Made plural for consistency
                item: `${baseUrl}/events`,
            },
            {
                "@type": "ListItem",
                position: 4,
                name: "About Us",
                item: `${baseUrl}/about-us`,
            },
            {
                "@type": "ListItem",
                position: 5,
                name: "FAQ",
                item: `${baseUrl}/faq`,
            },
        ],
    };
}

export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const locale = await getLocale();
    const messages = await getMessages();
    const fontClassName = getFontClassName(locale);
    const structuredData = generateStructuredData(locale);
    const breadcrumbData = generateBreadcrumbData();

    return (
        <html lang={locale} dir="ltr" suppressHydrationWarning>
            <head>
                {/* Performance optimizations */}
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin="anonymous"
                />
                <link rel="preconnect" href="https://cdn.onesignal.com" />
                <link
                    rel="preconnect"
                    href="https://www.google-analytics.com"
                />
                <link
                    rel="preconnect"
                    href="https://www.googletagmanager.com"
                />

                <meta
                    name="google-site-verification"
                    content={process.env.GOOGLE_VERIFICATION_CODE}
                />

                {/* DNS prefetch for additional performance */}
                <link
                    rel="dns-prefetch"
                    href="https://www.google-analytics.com"
                />
                <link
                    rel="dns-prefetch"
                    href="https://www.googletagmanager.com"
                />
                <link rel="dns-prefetch" href="https://fonts.googleapis.com" />

                {/* Resource hints for critical resources */}
                <link
                    rel="preload"
                    href="/logo.png"
                    as="image"
                    type="image/png"
                />
                <link
                    rel="preload"
                    href="/banner/angkor-museum.jpg"
                    as="image"
                    type="image/jpeg"
                />

                {/* OneSignal SDK with improved loading */}
                <script
                    src="https://cdn.onesignal.com/sdks/OneSignalSDK.js"
                    async
                    defer
                    data-init="false"
                    data-auto-init="false"
                />

                {/* FIXED: Enhanced structured data with proper schema */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(structuredData),
                    }}
                />

                {/* FIXED: Separate breadcrumb structured data */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(breadcrumbData),
                    }}
                />

                {/* Additional meta tags for better SEO and performance */}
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

                {/* Security headers */}
                <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
                <meta httpEquiv="X-Frame-Options" content="DENY" />
                <meta httpEquiv="X-XSS-Protection" content="1; mode=block" />
                <meta
                    httpEquiv="Referrer-Policy"
                    content="origin-when-cross-origin"
                />

                {/* Performance and accessibility */}
                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes, viewport-fit=cover"
                />
                <meta
                    name="theme-color"
                    content="#ffffff"
                    media="(prefers-color-scheme: light)"
                />
                <meta
                    name="theme-color"
                    content="#0d1117"
                    media="(prefers-color-scheme: dark)"
                />

                {/* PWA specific */}
                <meta name="apple-mobile-web-app-capable" content="yes" />
                <meta
                    name="apple-mobile-web-app-status-bar-style"
                    content="black-translucent"
                />
                <meta name="apple-mobile-web-app-title" content={siteName} />
                <meta name="mobile-web-app-capable" content="yes" />
                <meta name="application-name" content={siteName} />

                {/* Social media optimization */}
                <meta property="og:site_name" content={siteName} />
                <meta
                    property="og:locale"
                    content={locale === "km" ? "km_KH" : "en_US"}
                />
                <meta name="twitter:site" content="@btbteam" />
                <meta name="twitter:creator" content="@btbteam" />

                {/* Additional meta tags for Telegram */}
                <meta property="og:image" content="/logo.png" />
                <meta property="og:image:width" content="600" />
                <meta property="og:image:height" content="310" />
                <meta property="og:image:type" content="image/png" />
                <meta name="telegram:card" content="summary_large_image" />

                {/* Additional SEO */}
                <meta name="author" content="BTB Class Team" />
                <meta
                    name="copyright"
                    content={`© ${new Date().getFullYear()} ${siteName}. All rights reserved.`}
                />
                <meta name="coverage" content="Worldwide" />
                <meta name="target" content="all" />
                <meta name="HandheldFriendly" content="true" />
                <meta name="MobileOptimized" content="width" />

                <link rel="icon" href="/logo.png" type="image/png" />

                {/* Microsoft Clarity tracking script */}
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
                            (function(c,l,a,r,i,t,y){
                                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/${process.env.NEXT_PUBLIC_CLARITY_ID}?ref=bwt";
                                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                            })(window, document, "clarity", "script", "${process.env.NEXT_PUBLIC_CLARITY_ID}");
                        `,
                    }}
                />
            </head>
            <SessionWrapper>
                <body
                    className={`text-p1 bg-white ${fontClassName} antialiased`}
                >
                    <noscript>
                        <iframe
                            src="https://www.googletagmanager.com/ns.html?id=GTM-KNQGP7PQ"
                            height="0"
                            width="0"
                            style={{ display: "none", visibility: "hidden" }}
                        ></iframe>
                    </noscript>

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
