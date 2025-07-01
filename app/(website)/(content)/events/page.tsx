import { Suspense } from "react";
import { apiRequest } from "@/utils/api";
import HeroSlide from "./_components/slide-hero";
import { EventSection } from "./_components/event-section";
import { EventSkeleton } from "./_components/event-skeleton";
import { ApiResponse, PageProps, PaginationProps } from "@/types/response";
import { EventProps } from "@/types/events";
import { EventItemSkeleton } from "./_components/event-item-skeleton";
import { FilterEvent } from "./_components/filter-event";
import HeadingTitle from "@/components/feature/label/heading-title";
import { convertToLocalDate } from "@/utils/format";
import { getLocale } from "next-intl/server";
import { Metadata } from "next";

const siteUrl = process.env.SITE_URL || "";
export const metadata: Metadata = {
    title: "Events",
    description:
        "Discover upcoming events, exhibitions, and cultural programs at the SelaMonty. Join us to experience the richness of Khmer heritage.",
    keywords: ["Cambodia events", "National Museum", "Khmer culture", "exhibitions", "Phnom Penh museum"],
    openGraph: {
        title: "Events",
        description:
            "Stay updated with upcoming events and activities at the SelaMonty.",
        url: `${siteUrl}/events`,
        siteName: "Selamonty",
        images: [
            {
                url: `${siteUrl}/card/event-1.jpg`,
                width: 1200,
                height: 630,
                alt: "Museum Events",
            },
        ],
        type: "website",
    },
};

type EventComponentProps = {
    items: EventProps[];
    pagination: PaginationProps;
};

export default async function EventPage({ searchParams }: PageProps) {
    const resolvedSearchParams = await searchParams;
    const ongoingPage =
        (resolvedSearchParams?.["ongoing-page"] as string) || "1";
    const upcomingPage =
        (resolvedSearchParams?.["upcoming-page"] as string) || "1";
    const ongoingDate =
        (resolvedSearchParams?.["ongoing-date"] as string) || "";
    const upcomingDate =
        (resolvedSearchParams?.["upcoming-date"] as string) || "";

    const ongingEndpoint = `/events/filter?page=${ongoingPage}&size=12&date-filter=${ongoingDate ? convertToLocalDate(ongoingDate) : ""
        }&event-status=ONGOING`;
    const upcomingEndpoint = `/events/filter?page=${upcomingPage}&size=12&date-filter=${upcomingDate ? convertToLocalDate(upcomingDate) : ""
        }&event-status=UPCOMING`;

    const ongoingKey = `${ongoingPage}-${ongoingDate}`;
    const upcomingKey = `${upcomingPage}-${upcomingDate}`;
    const response = await apiRequest<ApiResponse<EventComponentProps>>(
        `/events/filter?page=1&size=3&event-status=AVAILABLE`
    );
    const availableEvents = response?.payload?.items || [];
    const local = await getLocale();

    return (
        <div className="grid w-full">
            <Suspense fallback={<EventSkeleton />}>
                {availableEvents && availableEvents.length > 0 && (
                    <HeroSlide events={availableEvents} />
                )}
                <div className="pd-screen container grid mt-12 gap-12">
                    <section id="ongoing-event" className="grid gap-7 w-full">
                        <HeadingTitle
                            titleKey={
                                local == "kh"
                                    ? "onGoing.highlight"
                                    : "onGoing.title"
                            }
                            highlightKey={
                                local == "kh"
                                    ? "onGoing.title"
                                    : "onGoing.highlight"
                            }
                            className="text-center"
                            first={false}
                            namespace="eventPage"
                        />

                        <FilterEvent
                            filterKey={"ongoing-date"}
                            dateValue={ongoingDate}
                        />
                        <Suspense
                            key={ongoingKey}
                            fallback={<EventItemSkeleton />}
                        >
                            <EventSection
                                endpoint={ongingEndpoint}
                                mode="ongoing"
                            />
                        </Suspense>
                    </section>

                    <section
                        id="coming-soon-event"
                        className="grid gap-7 w-full"
                    >
                        <HeadingTitle
                            titleKey={
                                local == "kh"
                                    ? "upComing.highlight" : "upComing.title"
                            }
                            highlightKey={
                                local == "kh"
                                    ? "upComing.title" : "upComing.highlight"

                            }
                            className="text-center"
                            first={false}
                            namespace="eventPage"
                        />

                        <FilterEvent
                            filterKey={"upcoming-date"}
                            dateValue={upcomingDate}
                        />
                        <Suspense
                            key={upcomingKey}
                            fallback={<EventItemSkeleton />}
                        >
                            <EventSection
                                endpoint={upcomingEndpoint}
                                mode="upcoming"
                            />
                        </Suspense>
                    </section>
                </div>
            </Suspense>
        </div>
    );
}
