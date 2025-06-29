// next-sitemap.config.js
/** @type {import('next-sitemap').IConfig} */
const siteUrl = process.env.SITE_URL || "https://www.selamonty.art";

module.exports = {
    siteUrl,
    generateRobotsTxt: true,
    generateIndexSitemap: true,
    changefreq: "daily",
    priority: 0.7,
    sitemapSize: 5000,
    exclude: ["/admin/**", "/museum-owner/**", "/profile/**"], // add any private routes here
    robotsTxtOptions: {
        policies: [
            {
                userAgent: "*",
                allow: "/",
                disallow: ["/admin/", "/museum-owner/", "/profile/"],
            },
        ],
    },
};
