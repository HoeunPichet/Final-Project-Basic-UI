import { MuseumFeature } from "../_components/museum-feature";
import { Landscape } from "../_components/landscape";
import { TicketDetail } from "../_components/ticket-detail";
import { SearchNormal } from "iconsax-reactjs";
import HeadingTitle from "@/components/feature/label/heading-title";
import { MuseumDetailProps } from "@/types/museum";

export const OverviewTab: React.FC<{ payload: MuseumDetailProps | null }> = ({ payload }) => {
    return (
        <div className="grid gap-12">
            {/* Museum Detail */}
            <article className="grid w-full gap-7 mt-10">
                <h4 className="text-h4 text-grey-900 uppercase">ABOUT {payload?.name || ""}</h4>
                <div className="grid grid-cols-5 w-full gap-x-5 gap-y-7">
                    <p className="col-span-3 text-p1 text-grey-800 whitespace-pre-line">{payload?.description || ""}</p>
                    <div className="col-span-2 w-full">
                        <TicketDetail payload={payload} />
                    </div>
                </div>
            </article>

            {/* Museum landscape */}
            <Landscape />

            {/* Museum Feature */}
            <MuseumFeature />

            {/* Museum Location */}
            <section className="grid gap-8">
                <div className="flex items-center justify-center gap-3">
                    <SearchNormal size={26} className="[&>*]:stroke-primary-700" />
                    <HeadingTitle title="Locate Us" className="text-center" />
                </div>
                {/* Google Map */}
                <div className="w-full h-[26rem] rounded-sm border border-grey-400 overflow-hidden">
                    <iframe className="w-full h-full" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3908.8046230935715!2d104.92657147452695!3d11.565859544137748!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109514824227a9d%3A0xb8be437d2b4aa725!2sNational%20Museum%20of%20Cambodia!5e0!3m2!1sen!2skh!4v1747831834460!5m2!1sen!2skh" loading="lazy"></iframe>
                </div>
            </section>
        </div>
    );
}
