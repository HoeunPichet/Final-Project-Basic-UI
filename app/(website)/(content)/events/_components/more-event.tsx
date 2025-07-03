import Link from "next/link";
import { MoreEventCard } from "./more-event-card";
import { apiRequest } from "@/utils/api";
import { ApiResponse, PaginationProps } from "@/types/response";

type EventPros = {
    eventId: string;
    title: string;
    subTitle: string;
    content: string;
    status: string;
    imageLinks: { images: string[] };
};

type EventComponentProps = {
    items: EventPros[];
    pagination: PaginationProps;
};

export const MoreEvent: React.FC<{ eventId: string }> = async () => {
    const responseOngoing = await apiRequest<ApiResponse<EventComponentProps>>(
        `/events/filter?page=1&size=4&event-status=ONGOING`);
    const ongoing = responseOngoing?.payload?.items || [];

    const responseComingSoon = await apiRequest<ApiResponse<EventComponentProps>>(
        `/events/filter?page=1&size=4&event-status=UPCOMING`
    );
    const comingSoon = responseComingSoon?.payload?.items || [];

    return (
        <aside className="col-span-full xl:col-span-1 mt-7 grid w-full gap-12 content-start">
            {/*Ongoing Events*/}
            <section className="grid gap-7">
                <div className="flex items-center justify-between gap-3 w-full">
                    <h6 className="text-s1 text-grey-900">Ongoing Events</h6>
                    <Link href="/events#ongoing-event" className="text-p1 underline text-primary-700 hover:text-primary-800">View all</Link>
                </div>
                <MoreEventCard items={ongoing ?? []} message="There are currently no ongoing events." />
            </section>

            {/*Coming soon*/}
            <section className="grid gap-7">
                <div className="flex items-center justify-between gap-3 w-full">
                    <h6 className="text-s1 text-grey-900">Upcoming Events</h6>
                    <Link href="/events#coming-soon-event" className="text-p1 underline text-primary-700 hover:text-primary-800">View all</Link>
                </div>
                <MoreEventCard items={comingSoon ?? []} message="There are currently no upcoming events." />
            </section>
        </aside>
    );
}
