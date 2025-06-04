import HeadingTitle from "@/components/feature/label/heading-title"
import { FC, Suspense } from "react"
import { MapPicker } from "./map-picker"
import MuseumArea from "./museum-area";
import { MuseumAreaSkeleton } from "./area-skeleton";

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
                    <MuseumArea />
                </Suspense>
            </section>
        </div>
    )
}
