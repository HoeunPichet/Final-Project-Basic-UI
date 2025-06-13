"use client";

import Events from "@/components/feature/card/event";
import Pagination from "@/components/feature/lib/pagination";
import { EventProps } from "@/types/events";
import { FC, useState } from "react";

export const GroupEvents: FC = () => {
    const [events, setEvents] = useState<EventProps[]>([
        {
            eventId: "1",
            title: "International Museum Day",
            imageLinks: { images: ["/card/event-1.jpg"] },
            subTitle: "A Global Celebration of Museums and Their Impact",
            content:
                "International Museum Day (IMD) is an annual event held on May 18 , organized by the International Council of Museums (ICOM) in cooperation with UNESCO. This special day unites museums, cultural institutions, and communities around the world to highlight the essential role that museums play in preserving heritage, promoting education, fostering intercultural dialogue, and driving sustainable development.",
            startDate: "June 12, 2025",
            endDate: "June 13, 2025",
        },
        {
            eventId: "2",
            title: "International Museum Day",
            imageLinks: { images: ["/card/event-2.jpg"] },
            subTitle: "A Global Celebration of Museums and Their Impact",
            content:
                "International Museum Day (IMD) is an annual event held on May 18 , organized by the International Council of Museums (ICOM) in cooperation with UNESCO. This special day unites museums, cultural institutions, and communities around the world to highlight the essential role that museums play in preserving heritage, promoting education, fostering intercultural dialogue, and driving sustainable development.",
            startDate: "June 12, 2025",
            endDate: "June 13, 2025",
        },
        {
            eventId: "3",
            title: "International Museum Day",
            imageLinks: { images: ["/card/event-3.jpg"] },
            subTitle: "A Global Celebration of Museums and Their Impact",
            content:
                "International Museum Day (IMD) is an annual event held on May 18 , organized by the International Council of Museums (ICOM) in cooperation with UNESCO. This special day unites museums, cultural institutions, and communities around the world to highlight the essential role that museums play in preserving heritage, promoting education, fostering intercultural dialogue, and driving sustainable development.",
            startDate: "June 12, 2025",
            endDate: "June 13, 2025",
        },
        {
            eventId: "4",
            title: "International Museum Day",
            imageLinks: { images: ["/card/event-1.jpg"] },
            subTitle: "A Global Celebration of Museums and Their Impact",
            content:
                "International Museum Day (IMD) is an annual event held on May 18 , organized by the International Council of Museums (ICOM) in cooperation with UNESCO. This special day unites museums, cultural institutions, and communities around the world to highlight the essential role that museums play in preserving heritage, promoting education, fostering intercultural dialogue, and driving sustainable development.",
            startDate: "June 12, 2025",
            endDate: "June 13, 2025",
        },
        {
            eventId: "5",
            title: "International Museum Day",
            imageLinks: { images: ["/card/event-2.jpg"] },
            subTitle: "A Global Celebration of Museums and Their Impact",
            content:
                "International Museum Day (IMD) is an annual event held on May 18 , organized by the International Council of Museums (ICOM) in cooperation with UNESCO. This special day unites museums, cultural institutions, and communities around the world to highlight the essential role that museums play in preserving heritage, promoting education, fostering intercultural dialogue, and driving sustainable development.",
            startDate: "June 12, 2025",
            endDate: "June 13, 2025",
        },
        {
            eventId: "6",
            title: "International Museum Day",
            imageLinks: { images: ["/card/event-3.jpg"] },
            subTitle: "A Global Celebration of Museums and Their Impact",
            content:
                "International Museum Day (IMD) is an annual event held on May 18 , organized by the International Council of Museums (ICOM) in cooperation with UNESCO. This special day unites museums, cultural institutions, and communities around the world to highlight the essential role that museums play in preserving heritage, promoting education, fostering intercultural dialogue, and driving sustainable development.",
            startDate: "June 12, 2025",
            endDate: "June 13, 2025",
        },
        {
            eventId: "7",
            title: "International Museum Day",
            imageLinks: { images: ["/card/event-1.jpg"] },
            subTitle: "A Global Celebration of Museums and Their Impact",
            content:
                "International Museum Day (IMD) is an annual event held on May 18 , organized by the International Council of Museums (ICOM) in cooperation with UNESCO. This special day unites museums, cultural institutions, and communities around the world to highlight the essential role that museums play in preserving heritage, promoting education, fostering intercultural dialogue, and driving sustainable development.",
            startDate: "June 12, 2025",
            endDate: "June 13, 2025",
        },
        {
            eventId: "8",
            title: "International Museum Day",
            imageLinks: { images: ["/card/event-2.jpg"] },
            subTitle: "A Global Celebration of Museums and Their Impact",
            content:
                "International Museum Day (IMD) is an annual event held on May 18 , organized by the International Council of Museums (ICOM) in cooperation with UNESCO. This special day unites museums, cultural institutions, and communities around the world to highlight the essential role that museums play in preserving heritage, promoting education, fostering intercultural dialogue, and driving sustainable development.",
            startDate: "June 12, 2025",
            endDate: "June 13, 2025",
        },
    ]);

    const handleDeleteEvent = (id: number | string) => {
        setEvents((prevEvents) =>
            prevEvents.filter((event) => event.eventId !== id)
        );
    };

    return (
        <>
            <section className="grid gap-7 w-full">
                <Events
                    items={events}
                    isMuseumOwner={true}
                    onDelete={handleDeleteEvent}
                />
                <div className="flex items-center justify-between">
                    <p className="text-p1 text-grey-900">
                        {events.length} of {events.length} results
                    </p>
                    <Pagination />
                </div>
            </section>
        </>
    );
}
