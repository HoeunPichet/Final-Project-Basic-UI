import { MuseumNearYou } from "./_components/museum-near-you";
import { MuseumCollection } from "./_components/museum-collection";
import { PageProps } from "@/types/response";
import { JSX } from "react";
import { AnimatedSection } from "@/components/feature/animation/animation-section";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { Metadata } from "next";

const siteUrl = process.env.SITE_URL || "";
export const metadata: Metadata = {
    title: "Museum",
    description:
        "Explore the rich cultural heritage and historical artifacts housed in the SelaMonty. Learn about Khmer art, religion, and civilization across the centuries.",
    keywords: [
        "SelaMonty",
        "Khmer heritage",
        "Cambodian art",
        "Phnom Penh museum",
        "Angkor artifacts",
        "Khmer culture",
    ],
    openGraph: {
        title: "Museum",
        description:
            "Discover the history, zones, and cultural treasures of the National Museum of Cambodia in Phnom Penh.",
        url: `${siteUrl}/museum`,
        siteName: "SelaMonty",
        images: [
            {
                url: `${siteUrl}/card/national-museum.jpg`,
                width: 1200,
                height: 630,
                alt: "National Museum of Cambodia",
            },
        ],
        type: "website",
    },
};

export default function MuseumPage({ searchParams }: PageProps): JSX.Element {
    const t = useTranslations("museumPage");
    return (
        <div className="grid gap-12">
            {/* Banner Section */}
            <section className="w-full sm:h-[37rem] relative">
                <Image src="/banner/museum.webp" className="w-full h-full object-[100%_80%] object-cover" width={1440} height={596} alt="Museum Banner" priority />
                <div className="absolute top-0 left-0 z-10 w-full h-full bg-black/30"></div>
                <div className="absolute z-20 top-1/2 left-1/2 -translate-1/2 flex flex-col gap-6 items-center p-5 w-full">
                    <AnimatedSection animation="fade-up">
                        <h1 className="text-3xl sm:text-5xl font-bold drop-shadow-500 text-white text-center">{t("exploreCollection")}</h1>
                    </AnimatedSection>
                    <AnimatedSection animation="fade-up" delay={200}>
                        <p className="text-h5 font-medium drop-shadow-500 text-white text-center max-w-3xl">{t("express")}</p>
                    </AnimatedSection>
                </div>
            </section >

            <div className="container grid gap-12">
                {/* Museum Near You */}
                <MuseumNearYou searchParams={searchParams} />
                {/* Museum Collections */}
                <MuseumCollection searchParams={searchParams} />
            </div>
        </div >
    );
}
