import Events from "@/components/feature/card/event";
import HeadingTitle from "@/components/feature/label/heading-title";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { SearchNormal } from "iconsax-reactjs";
import { FC } from "react"

export const EventsTab: FC = () => {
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
        <form className="grid w-full mt-10 gap-12">
            {/* Search Seaction */}
            <header className="flex w-full justify-between gap-5">
                <HeadingTitle title="View Events" />
                <div className="relative w-full max-w-80">
                    <Input placeholder="Seach by title..." />
                    <div className="absolute top-0 right-0">
                        <Button type="submit">
                            <SearchNormal size={21} />
                        </Button>
                    </div>
                </div>
            </header>

            {/* Events List */}
            <section className="grid sm:grid-cols-2 lg:grid-cols-3 w-full gap-7 xl:gap-10">
                <Events items={events} />
            </section>

            {/* Pagination */}
            <Pagination>
                <PaginationContent>
                    <PaginationItem>
                        <PaginationPrevious href="#" />
                    </PaginationItem>
                    <PaginationItem>
                        <PaginationLink href="#" isActive>1</PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                        <PaginationLink href="#">
                            2
                        </PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                        <PaginationLink href="#">3</PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                        <PaginationEllipsis />
                    </PaginationItem>
                    <PaginationItem>
                        <PaginationLink href="#">
                            10
                        </PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                        <PaginationNext href="#" />
                    </PaginationItem>
                </PaginationContent>
            </Pagination>
        </form>
    );
}
