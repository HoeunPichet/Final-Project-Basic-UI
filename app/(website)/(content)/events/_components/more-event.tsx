import Link from "next/link";
import { MoreEventCard } from "./more-event-card";
import {apiRequest} from "@/utils/api";
import {ApiResponse} from "@/types/response";

const events = [
    {
        id: 1,
        title: "Long Night of Museums",
        subtitle: "A single night where dozens (or hundreds) of museums open.",
        image: "/card/event-3.jpg",
        soon: false
    },
    {
        id: 2,
        title: "Long Night of Museums",
        subtitle: "A single night where dozens (or hundreds) of museums open.",
        image: "/card/event-2.jpg",
        soon: false
    },
    {
        id: 3,
        title: "Long Night of Museums",
        subtitle: "A single night where dozens (or hundreds) of museums open.",
        image: "/card/event-1.jpg",
        soon: false
    },
    {
        id: 4,
        title: "Long Night of Museums",
        subtitle: "A single night where dozens (or hundreds) of museums open.",
        image: "/card/event-3.jpg",
        soon: true
    },
];

type EventPros = {
    eventId: string;
    title: string;
    subTitle: string;
    content: string;
    startDate: string;
    endDate: string;
    imageLinks: { images: string[] };
    curator: string;
    accessibilityNote: string;
    museum: {
        museumId: string;
        name: string;
    };
};

export const MoreEvent: React.FC<{ eventId: string }> = async ({ eventId }) => {
    console.log("Event ID: ", eventId);

    const responseEvent = await apiRequest<ApiResponse<EventPros>>(
        `/events/${eventId}`);
    const event = responseEvent?.payload;

    return (
        <aside className="mt-7 grid w-full gap-12 content-start">
            {/* Popular Events */}
            {/*Ending Soon*/}
            <section className="grid gap-7">
                <div className="flex items-center justify-between gap-3 w-full">
                    <h6 className="text-s1 text-grey-900">Popular Events</h6>
                    <Link href="/events" className="text-p1 underline text-primary-700 hover:text-primary-800">View all</Link>
                </div>
                <MoreEventCard items={events} />
            </section>

            {/* Latest Events */}
            {/*New & Upcoming Events*/}
            <section className="grid gap-7">
                <div className="flex items-center justify-between gap-3 w-full">
                    <h6 className="text-s1 text-grey-900">Latest Events</h6>
                    <Link href="/events" className="text-p1 underline text-primary-700 hover:text-primary-800">View all</Link>
                </div>
                <MoreEventCard items={events} />
            </section>
        </aside>
    );
}
