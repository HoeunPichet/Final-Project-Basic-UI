import Events from "@/components/feature/card/event";
import HeadingTitle from "@/components/feature/label/heading-title";
import Pagination from "@/components/feature/lib/pagination";
import { FC } from "react"
import { SearchData } from "../_components/search-data";
// import { EventProps } from "@/types/events";
// import { ApiResponse } from "@/types/response";
// import { apiRequest } from "@/utils/api";

export const EventsTab: FC = async () => {
    const events = [
        {
            eventId: 1,
            title: "International Museum Day",
            imageLinks: { images: ["/card/event-1.jpg"] },
            subTitle: "A Global Celebration of Museums and Their Impact",
            content: "International Museum Day (IMD) is an annual event held on May 18 , organized by the International Council of Museums (ICOM) in cooperation with UNESCO. This special day unites museums, cultural institutions, and communities around the world to highlight the essential role that museums play in preserving heritage, promoting education, fostering intercultural dialogue, and driving sustainable development.",
            startDate: "June 12, 2025",
            endDate: "June 13, 2025",
        },
        {
            eventId: 2,
            title: "International Museum Day",
            imageLinks: { images: ["/card/event-2.jpg"] },
            subTitle: "A Global Celebration of Museums and Their Impact",
            content: "International Museum Day (IMD) is an annual event held on May 18 , organized by the International Council of Museums (ICOM) in cooperation with UNESCO. This special day unites museums, cultural institutions, and communities around the world to highlight the essential role that museums play in preserving heritage, promoting education, fostering intercultural dialogue, and driving sustainable development.",
            startDate: "June 12, 2025",
            endDate: "June 13, 2025",
        },
        {
            eventId: 3,
            title: "International Museum Day",
            imageLinks: { images: ["/card/event-3.jpg"] },
            subTitle: "A Global Celebration of Museums and Their Impact",
            content: "International Museum Day (IMD) is an annual event held on May 18 , organized by the International Council of Museums (ICOM) in cooperation with UNESCO. This special day unites museums, cultural institutions, and communities around the world to highlight the essential role that museums play in preserving heritage, promoting education, fostering intercultural dialogue, and driving sustainable development.",
            startDate: "June 12, 2025",
            endDate: "June 13, 2025",
        },
        {
            eventId: 4,
            title: "International Museum Day",
            imageLinks: { images: ["/card/event-1.jpg"] },
            subTitle: "A Global Celebration of Museums and Their Impact",
            content: "International Museum Day (IMD) is an annual event held on May 18 , organized by the International Council of Museums (ICOM) in cooperation with UNESCO. This special day unites museums, cultural institutions, and communities around the world to highlight the essential role that museums play in preserving heritage, promoting education, fostering intercultural dialogue, and driving sustainable development.",
            startDate: "June 12, 2025",
            endDate: "June 13, 2025",
        },
        {
            eventId: 5,
            title: "International Museum Day",
            imageLinks: { images: ["/card/event-2.jpg"] },
            subTitle: "A Global Celebration of Museums and Their Impact",
            content: "International Museum Day (IMD) is an annual event held on May 18 , organized by the International Council of Museums (ICOM) in cooperation with UNESCO. This special day unites museums, cultural institutions, and communities around the world to highlight the essential role that museums play in preserving heritage, promoting education, fostering intercultural dialogue, and driving sustainable development.",
            startDate: "June 12, 2025",
            endDate: "June 13, 2025",
        },
        {
            eventId: 6,
            title: "International Museum Day",
            imageLinks: { images: ["/card/event-3.jpg"] },
            subTitle: "A Global Celebration of Museums and Their Impact",
            content: "International Museum Day (IMD) is an annual event held on May 18 , organized by the International Council of Museums (ICOM) in cooperation with UNESCO. This special day unites museums, cultural institutions, and communities around the world to highlight the essential role that museums play in preserving heritage, promoting education, fostering intercultural dialogue, and driving sustainable development.",
            startDate: "June 12, 2025",
            endDate: "June 13, 2025",
        },
        {
            eventId: 7,
            title: "International Museum Day",
            imageLinks: { images: ["/card/event-1.jpg"] },
            subTitle: "A Global Celebration of Museums and Their Impact",
            content: "International Museum Day (IMD) is an annual event held on May 18 , organized by the International Council of Museums (ICOM) in cooperation with UNESCO. This special day unites museums, cultural institutions, and communities around the world to highlight the essential role that museums play in preserving heritage, promoting education, fostering intercultural dialogue, and driving sustainable development.",
            startDate: "June 12, 2025",
            endDate: "June 13, 2025",
        },
        {
            eventId: 8,
            title: "International Museum Day",
            imageLinks: { images: ["/card/event-2.jpg"] },
            subTitle: "A Global Celebration of Museums and Their Impact",
            content: "International Museum Day (IMD) is an annual event held on May 18 , organized by the International Council of Museums (ICOM) in cooperation with UNESCO. This special day unites museums, cultural institutions, and communities around the world to highlight the essential role that museums play in preserving heritage, promoting education, fostering intercultural dialogue, and driving sustainable development.",
            startDate: "June 12, 2025",
            endDate: "June 13, 2025",
        },
    ];
    // const response = await apiRequest<ApiResponse<EventProps>>(`/events?museumId=${museumId}`);
    // const events = response?.payload || [];

    return (
        <div className="grid w-full mt-10 gap-12">
            {/* Search Seaction */}
            <header className="flex w-full justify-between gap-5">
                <HeadingTitle title="View Events" />
                <SearchData />
            </header>

            {/* Events List */}
            <section className="grid w-full">
                <Events items={events} />
            </section>

            {/* Pagination */}
            <div className="grid justify-center">
                <Pagination />
            </div>
        </div>
    );
}
