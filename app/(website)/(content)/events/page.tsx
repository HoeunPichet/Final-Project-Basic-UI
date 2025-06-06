import HeroSlide from "./_components/slide-hero";
import {ApiResponse, PageProps, PaginationProps} from "@/types/response";
import {apiRequest} from "@/utils/api";
import EventSection from "@/app/(website)/(content)/events/_components/event-section";
import {Suspense} from "react";
export type EventPros = {
    eventId: number;
    title: string;
    subTitle: string;
    content: string;
    startDate: string;
    endDate: string;
    imageLinks: {
        images: string[];
    };
};

type EventComponentProps = {
    items: EventPros[];
    pagination: PaginationProps;
};

export default async function EventPage ({searchParams} : PageProps)  {
    const resolvedSearchParams = await searchParams;
    // const page = resolvedSearchParams?.page || "";
    const ongoingPage = resolvedSearchParams?.ongoing_page || "";
    const upcomingPage = resolvedSearchParams?.upcoming_page || "";

    const suspenseKey = `${resolvedSearchParams?.ongoing_page || '1'}-${resolvedSearchParams?.upcoming_page || '1'}-${resolvedSearchParams?.ongoing_date || ''}-${resolvedSearchParams?.upcoming_date || ''}`;

    const ongoingDate = resolvedSearchParams?.ongoing_date || "";
    const upcomingDate = resolvedSearchParams?.upcoming_date || "";

    const responseOngoingEvents = await apiRequest<ApiResponse<EventComponentProps>>(`/events/filter?page=${ongoingPage}&size=1&date-filter=${ongoingDate}&event-status=ONGOING`);
    const responseUpcomingEvents = await apiRequest<ApiResponse<EventComponentProps>>(`/events/filter?page=${upcomingPage}&size=1&date-filter=${upcomingDate}&event-status=UPCOMING`)

    console.log("responseOngoingEvents: ", responseOngoingEvents);
    console.log("responseUpcomingEvents: ", responseUpcomingEvents);

    const ongoingEvents = responseOngoingEvents?.payload?.items || [];
    const ongoingPaging = responseOngoingEvents?.payload?.pagination;

    const upcomingEvents = responseUpcomingEvents?.payload?.items || [];
    const upcomingPaging = responseUpcomingEvents?.payload?.pagination;

    return (
        <>
            <div className="grid w-full">
                <Suspense fallback={null}>
                    <HeroSlide />
                    <div className="pd-screen container grid mt-12 gap-12">

                        {/* Fetched Ongoing Events */}
                        <EventSection
                            title="Events"
                            highlight="Ongoing"
                            filterKey="ongoing_date"
                            suspenseKey={suspenseKey}
                            events={ongoingEvents}
                            paging={ongoingPaging}
                            mode={"ongoing"}
                        />

                        {/* Fetched Upcoming Events */}
                        <EventSection
                            title="Events"
                            highlight="Coming soon"
                            filterKey="upcoming_date"
                            suspenseKey={suspenseKey}
                            events={upcomingEvents}
                            paging={upcomingPaging}
                            mode={"upcoming"}
                        />

                    </div>
                </Suspense>
            </div>
        </>
    );
};
