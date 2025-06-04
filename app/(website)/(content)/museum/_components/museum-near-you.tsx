import HeadingTitle from "@/components/feature/label/heading-title"
import { FC, Suspense } from "react"
import { MapPicker } from "./map-picker"
import MuseumArea from "./museum-area";
import { MuseumAreaSkeleton } from "./area-skeleton";

const museums = [
    {
        id: 1,
        name: "National Museum",
        image: "/card/event-1.jpg",
        address: "Teuk Thlar, Phnom Penh",
        distance: "2.5 km",
        isFavorite: true,
        rating: "4.8",
        openHour: "10AM-5PM",
        review: 1024
    },
    {
        id: 2,
        name: "National Museum",
        image: "/card/event-2.jpg",
        address: "Teuk Thlar, Phnom Penh",
        distance: "2.5 km",
        isFavorite: false,
        rating: "3.0",
        openHour: "10AM-5PM",
        review: 1024
    },
    {
        id: 3,
        name: "National Museum",
        image: "/card/event-3.jpg",
        address: "Teuk Thlar, Phnom Penh",
        distance: "3 km",
        isFavorite: false,
        rating: "4.5",
        openHour: "10AM-5PM",
        review: 1024
    },
    {
        id: 4,
        name: "National Museum",
        image: "/card/event-1.jpg",
        address: "Teuk Thlar, Phnom Penh",
        distance: "4.5 km",
        isFavorite: false,
        rating: "4.0",
        openHour: "10AM-5PM",
        review: 1024
    },
];

export const MuseumNearYou: FC = () => {
    return (
        <div className="grid gap-12 w-full pd-screen">
            {/* Museum Near You */}
            <section className="grid gap-10">
                <HeadingTitle title="Museum" highlight="Near You" />
                <MapPicker />
            </section>

            {/* Museum in your area */}
            <section className="grid gap-10">
                <HeadingTitle title="Museum" highlight="In Your Area" />
                <Suspense fallback={<MuseumAreaSkeleton />}>
                    <MuseumArea items={museums} />
                </Suspense>
            </section>
        </div>
    )
}
