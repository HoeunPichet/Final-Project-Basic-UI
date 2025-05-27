import HeadingTitle from "@/components/feature/label/heading-title"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Gps } from "iconsax-reactjs"
import { FC } from "react"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import MuseumArea from "@/components/feature/card/museum-area"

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
        <form className="grid gap-12 w-full pd-screen">
            {/* Museum Near You */}
            <section className="grid gap-10">
                <HeadingTitle title="Museum" highlight="Near You" />
                <div className="grid gap-5">
                    <fieldset className="flex w-full items-center justify-between gap-5">
                        <div className="basis-1/2 flex items-center gap-5">
                            <Input type="text" name="search" placeholder="Enter your location or use current location" />
                            <Button size={"icon"} className="h-12 w-12">
                                <Gps size={32} />
                            </Button>
                        </div>
                        <div className="flex items-center gap-5">
                            <label htmlFor="distance" className="text-p1">Distance:</label>
                            <Select name="distance">
                                <SelectTrigger className="w-48">
                                    <SelectValue placeholder="Within 5 km" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="1km">Within 1 km</SelectItem>
                                    <SelectItem value="2km">Within 2 km</SelectItem>
                                    <SelectItem value="5km">Within 5 km</SelectItem>
                                    <SelectItem value="10km">Within 10 km</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </fieldset>
                    {/* Google Map */}
                    <div className="w-full h-[26rem] rounded-sm border border-grey-400 overflow-hidden">
                        <iframe className="w-full h-full" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3908.8046230935715!2d104.92657147452695!3d11.565859544137748!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109514824227a9d%3A0xb8be437d2b4aa725!2sNational%20Museum%20of%20Cambodia!5e0!3m2!1sen!2skh!4v1747831834460!5m2!1sen!2skh" loading="lazy"></iframe>
                    </div>
                </div>
            </section>

            {/* Museum in your area */}
            <section className="grid gap-10">
                <HeadingTitle title="Museum" highlight="In Your Area" />
                <MuseumArea items={museums} />
            </section>
        </form>
    )
}
