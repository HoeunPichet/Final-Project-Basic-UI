import { MuseumFeature } from "../_components/museum-feature";
import { Landscape } from "../_components/landscape";
import { TicketDetail } from "../_components/ticket-detail";
import { SearchNormal } from "iconsax-reactjs";
import HeadingTitle from "@/components/feature/label/heading-title";
import { MuseumDetailProps } from "@/types/museum";
import { MarkMap } from "../../../../../components/feature/lib/mark-map";

export const OverviewTab: React.FC<{ payload: MuseumDetailProps | null }> = ({ payload }) => {
    return (
        <div className="grid gap-6 sm:gap-8 lg:gap-12">
            {/* Museum Detail */}
            <article className="grid w-full gap-4 sm:gap-6 lg:gap-7 mt-6 sm:mt-8 lg:mt-10">
                <h4 className="sm:text-xl text-h4 text-grey-900 uppercase font-bold">
                    ABOUT {payload?.name || ""}
                </h4>
                <div className="grid grid-cols-1 lg:grid-cols-5 w-full gap-4 lg:gap-x-5 lg:gap-y-7">
                    <p className="lg:col-span-3 text-sm sm:text-base lg:text-p1 text-grey-800 whitespace-pre-line leading-relaxed">
                        {payload?.description || ""}
                    </p>
                    <div className="lg:col-span-2 w-full">
                        <TicketDetail payload={payload} />
                    </div>
                </div>
            </article>

            {/* Museum landscape */}
            <Landscape payload={payload} />

            {/* Museum Feature */}
            <MuseumFeature payload={payload} />

            {/* Museum Location */}
            <section className="grid gap-4 lg:gap-8 sm:mt-0 md:mt-10 lg:mt-40">
                <div className="flex items-center justify-center gap-2 sm:gap-3">
                    <SearchNormal size={20} className="sm:w-6 sm:h-6 lg:w-7 lg:h-7 [&>*]:stroke-primary-700" />
                    <HeadingTitle title="Locate Us" className="text-center text-base sm:text-lg lg:text-xl" />
                </div>
                {/* Google Map */}
                <div className="w-full h-64 sm:h-80 md:h-96 lg:h-[26rem] rounded-sm border border-grey-400 overflow-hidden">
                    <MarkMap
                        center={{ lat: payload?.lat || 0, lng: payload?.lng || 0 }}
                        zoom={15}
                        markers={[{
                            id: payload?.museumId || "",
                            position: { lat: payload?.lat || 0, lng: payload?.lng || 0 },
                            title: payload?.name || ""
                        }]}
                    />
                </div>
            </section>
        </div>
    );
}
