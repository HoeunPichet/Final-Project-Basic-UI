import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
    /* config options here */
    images: {
        dangerouslyAllowSVG: true,
        contentDispositionType: "attachment",
        contentSecurityPolicy:
            "default-src 'self'; script-src 'none'; sandbox;",
        remotePatterns: [
            {
                protocol: "https",
                hostname: "*",
            },
            {
                protocol: "http",
                hostname: "*",
            },
        ],
    },
    /* config options here */
    output: "standalone",
    experimental: {
        serverActions: {
            bodySizeLimit: "200mb",
        },
    },
    reactStrictMode: true,
    trailingSlash: false,
    async headers() {
        return [
            {
                source: "/:path*",
                headers: [
                    {
                        key: "X-Forwarded-Proto",
                        value: "https",
                    },
                ],
            },
        ];
    },
};

export default withNextIntl(nextConfig);
