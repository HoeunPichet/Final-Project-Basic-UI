import { FC } from "react"
import { MuseumFeature } from "../_components/museum-feature";
import { Landscape } from "../_components/landscape";
import { TicketDetail } from "../_components/ticket-detail";
import { SearchNormal } from "iconsax-reactjs";
import HeadingTitle from "@/components/feature/label/heading-title";

export const OverviewTab: FC = () => {

    return (
        <div className="grid gap-12">
            {/* Museum Detail */}
            <article className="grid w-full gap-7 mt-10">
                <h4 className="text-h4 text-grey-900">ABOUT NATIONAL MUSEUM OF CAMOBODIA</h4>
                <div className="grid grid-cols-5 w-full gap-x-5 gap-y-7">
                    <p className="col-span-3 text-p1 text-grey-800">
                        The museum houses one of the world&apos;s largest collections of Khmer art, including sculptural, Khmer ceramics, bronzes, and ethnographic objects. Its collection includes over 14,000 items, from prehistoric times to periods before, during and after the Khmer Empire, which at its height stretched from Thailand, across present-day Cambodia, to southern Vietnam.<br></br><br></br>
                        The National Museum of Cambodia is located on Street 10 in central Phnom Penh, to the north of the Royal Palace and on the west side of Veal Preah Man square. The visitors&apos; entrance to the compound is at the corner of Streets 13 and 178. The Royal University of Fine Arts is located on the west side of the museum. The museum is under the authority of the Cambodian Ministry of Culture and Fine Arts. The museum buildings, inspired by Khmer temple architecture, were constructed between 1917 and 1924, the museum was officially inaugurated in 1920, and it was renovated in 1968. The museum promotes awareness, understanding and appreciation of Cambodia&apos;s culture and heritage, aiming to educate and inspire its visitors.
                    </p>
                    <div className="col-span-2 w-full">
                        <TicketDetail />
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
