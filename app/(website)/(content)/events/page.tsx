
import { JSX } from "react";
import HeroSlide from "./_components/slide-hero";
import Events from "@/components/feature/card/event";
import Pagination from "@/components/feature/lib/pagination";
import HeadingTitle from "@/components/feature/label/heading-title";
import { DatePicker } from "@/components/ui/date-picker";
export default function EventPage(): JSX.Element {

    const events = [
        {
            id: 1,
            title: "International Museum Day",
            image: "/card/event-1.jpg",
            subtitle: "A Global Celebration of Museums and Their Impact",
            description: "International Museum Day (IMD) is an annual event held on May 18 , organized by the International Council of Museums (ICOM) in cooperation with UNESCO. This special day unites museums, cultural institutions, and communities around the world to highlight the essential role that museums play in preserving heritage, promoting education, fostering intercultural dialogue, and driving sustainable development.",
            startDate: "June 12, 2025",
            endDate: "June 13, 2025",
        },
        {
            id: 2,
            title: "International Museum Day",
            image: "/card/event-2.jpg",
            subtitle: "A Global Celebration of Museums and Their Impact",
            description: "International Museum Day (IMD) is an annual event held on May 18 , organized by the International Council of Museums (ICOM) in cooperation with UNESCO. This special day unites museums, cultural institutions, and communities around the world to highlight the essential role that museums play in preserving heritage, promoting education, fostering intercultural dialogue, and driving sustainable development.",
            startDate: "June 12, 2025",
            endDate: "June 13, 2025",
        },
        {
            id: 3,
            title: "International Museum Day",
            image: "/card/event-3.jpg",
            subtitle: "A Global Celebration of Museums and Their Impact",
            description: "International Museum Day (IMD) is an annual event held on May 18 , organized by the International Council of Museums (ICOM) in cooperation with UNESCO. This special day unites museums, cultural institutions, and communities around the world to highlight the essential role that museums play in preserving heritage, promoting education, fostering intercultural dialogue, and driving sustainable development.",
            startDate: "June 12, 2025",
            endDate: "June 13, 2025",
        },
        {
            id: 4,
            title: "International Museum Day",
            image: "/card/event-1.jpg",
            subtitle: "A Global Celebration of Museums and Their Impact",
            description: "International Museum Day (IMD) is an annual event held on May 18 , organized by the International Council of Museums (ICOM) in cooperation with UNESCO. This special day unites museums, cultural institutions, and communities around the world to highlight the essential role that museums play in preserving heritage, promoting education, fostering intercultural dialogue, and driving sustainable development.",
            startDate: "June 12, 2025",
            endDate: "June 13, 2025",
        },
        {
            id: 5,
            title: "International Museum Day",
            image: "/card/event-2.jpg",
            subtitle: "A Global Celebration of Museums and Their Impact",
            description: "International Museum Day (IMD) is an annual event held on May 18 , organized by the International Council of Museums (ICOM) in cooperation with UNESCO. This special day unites museums, cultural institutions, and communities around the world to highlight the essential role that museums play in preserving heritage, promoting education, fostering intercultural dialogue, and driving sustainable development.",
            startDate: "June 12, 2025",
            endDate: "June 13, 2025",
        },
        {
            id: 6,
            title: "International Museum Day",
            image: "/card/event-3.jpg",
            subtitle: "A Global Celebration of Museums and Their Impact",
            description: "International Museum Day (IMD) is an annual event held on May 18 , organized by the International Council of Museums (ICOM) in cooperation with UNESCO. This special day unites museums, cultural institutions, and communities around the world to highlight the essential role that museums play in preserving heritage, promoting education, fostering intercultural dialogue, and driving sustainable development.",
            startDate: "June 12, 2025",
            endDate: "June 13, 2025",
        },
        {
            id: 7,
            title: "International Museum Day",
            image: "/card/event-1.jpg",
            subtitle: "A Global Celebration of Museums and Their Impact",
            description: "International Museum Day (IMD) is an annual event held on May 18 , organized by the International Council of Museums (ICOM) in cooperation with UNESCO. This special day unites museums, cultural institutions, and communities around the world to highlight the essential role that museums play in preserving heritage, promoting education, fostering intercultural dialogue, and driving sustainable development.",
            startDate: "June 12, 2025",
            endDate: "June 13, 2025",
        },
        {
            id: 8,
            title: "International Museum Day",
            image: "/card/event-2.jpg",
            subtitle: "A Global Celebration of Museums and Their Impact",
            description: "International Museum Day (IMD) is an annual event held on May 18 , organized by the International Council of Museums (ICOM) in cooperation with UNESCO. This special day unites museums, cultural institutions, and communities around the world to highlight the essential role that museums play in preserving heritage, promoting education, fostering intercultural dialogue, and driving sustainable development.",
            startDate: "June 12, 2025",
            endDate: "June 13, 2025",
        },
    ]

    return (
        <>
            <div className="grid w-full">
                <HeroSlide />
                <div className="pd-screen container grid mt-12 gap-12">
                    {/* Ongoing Events */}
                    <section className="grid gap-7 w-full">
                        <HeadingTitle
                            title="Events"
                            highlight="Ongoing"
                            className="text-center"
                            first={false}
                        />

                        <div className="flex items-center justify-between">
                            <h6 className="text-s2 text-grey-900">
                                Filter Date
                            </h6>
                            <DatePicker className="w-sm" />
                        </div>
                        <section className="grid sm:grid-cols-2 lg:grid-cols-3 w-full gap-7 xl:gap-10">
                            <Events items={events} />
                        </section>
                        <div className="flex items-center justify-between">
                            <p className="text-p1 text-grey-900">
                                60 of 260 results
                            </p>
                            <Pagination />
                        </div>
                    </section>

                    {/* Coming soon */}
                    <section className="grid gap-7 w-full">
                        <HeadingTitle
                            title="Events"
                            highlight="Coming soon"
                            className="text-center"
                            first={false}
                        />

                        <div className="flex items-center justify-between">
                            <h6 className="text-s2 text-grey-900">
                                Filter Date
                            </h6>
                            <DatePicker className="w-sm" />
                        </div>

                        <section className="grid sm:grid-cols-2 lg:grid-cols-3 w-full gap-7 xl:gap-10">
                            <Events items={events} />
                        </section>
                        <div className="flex items-center justify-between">
                            <p className="text-p1 text-grey-900">
                                60 of 260 results
                            </p>
                            <Pagination />
                        </div>
                    </section>
                </div>
            </div>
        </>
    );
};
