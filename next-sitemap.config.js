/** @type {import('next-sitemap').IConfig} */
// Base site URL, fallback to production if not set
const siteUrl = process.env.SITE_URL || "https://www.selamonty.art";

// Excluded paths (admin, owner, profile dashboards)
const excludedPaths = ["/admin/**", "/museum-owner/**", "/profile/**"];

// Robots.txt policies
const robotsPolicies = [
    {
        userAgent: "*",
        allow: "/",
        disallow: excludedPaths,
    },
];

// Common lastmod date for all additional paths
const lastmod = new Date().toISOString();

// Additional static paths for sitemap
const additionalPathConfigs = [
    { path: "/museum", changefreq: "weekly", priority: 0.5 },
    { path: "/events", changefreq: "weekly", priority: 0.4 },
    { path: "/about-us", changefreq: "weekly", priority: 0.3 },
    { path: "/faq", changefreq: "weekly", priority: 0.2 },
    { path: "/login", changefreq: "weekly", priority: 0.1 },
];

const config = {
    siteUrl,
    generateRobotsTxt: false,
    generateIndexSitemap: true,
    autoLastmod: true,
    changefreq: "daily",
    priority: 0.7,
    sitemapSize: 5000,
    trailingSlash: false,
    exclude: excludedPaths,
    robotsTxtOptions: {
        policies: robotsPolicies,
        includeNonIndexSitemaps: true,
    },
    // Add static pages to sitemap
    additionalPaths: async (config) => {
        return additionalPathConfigs.map(({ path, changefreq, priority }) => ({
            loc: `${config.siteUrl}${path}`,
            lastmod,
            changefreq,
            priority,
        }));
    },
};

module.exports = config;
