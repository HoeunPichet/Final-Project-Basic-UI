import { EventPhoto } from "./event-photo";
import { ArrowRight, Calendar, InfoCircle, Location, TickCircle } from "iconsax-reactjs";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const EventDetail: React.FC<{ eventId: string }> = ({ eventId }) => {
    console.log(eventId);

    return (
        <section className="col-span-2 grid gap-10">
            <div className="grid gap-5">
                {/* Title */}
                <div className="flex flex-col gap-1.5">
                    <h3 className="text-h3 text-grey-900">International Museum Day</h3>
                    <p className="text-p3 text-grey-800">Managed by <span className="text-p4 text-primary-700">Bunath</span></p>
                </div>

                {/* Event Photo */}
                <EventPhoto />
            </div>

            {/* Content Detail */}
            <article className="grid gap-5 w-full">
                <h5 className="text-h5 text-grey-900">A Global Celebration of Museums and Their Impact</h5>
                <p className="text-p1 text-grey-800">International Museum Day (IMD) is an annual event held on May 18 , organized by the International Council of Museums (ICOM) in cooperation with UNESCO. This special day unites museums, cultural institutions, and communities around the world to highlight the essential role that museums play in preserving heritage, promoting education, fostering intercultural dialogue, and driving sustainable development. Each year, International Museum Day revolves around a central theme that reflects current global challenges or opportunities in the museum sector. Recent themes have included “Museums for Equality: Diversity and Inclusion” , “The Future of Tradition” , and “Museums as Cultural Hubs” . These themes encourage museums to rethink their roles in society — not just as places of preservation, but as dynamic spaces for learning, innovation, and social change. On this day, museums across the globe open their doors to the public with free entry , special exhibitions , guided tours , workshops , and lectures . It’s also a time when institutions showcase how they contribute to issues like climate action, digital transformation, and community engagement. Whether it&apos;s a local history museum, a science center, or a major art gallery, IMD encourages people of all ages to explore and appreciate the richness of human creativity and natural heritage. By celebrating International Museum Day, we recognize museums as keepers of memory , educators of the public , and bridges between cultures — ensuring that the past continues to inspire the future.</p>
            </article>

            {/* Date and Location */}
            <section className="py-6 px-10 bg-white shadow-600 rounded-sm border-l-8 border-primary-700">
                <div className="grid grid-cols-3 gap-5 pb-6 border-b border-grey-200">
                    <dl className="grid gap-1">
                        <dt className="flex items-center gap-2.5">
                            <Calendar size={18} className="[&>*]:stroke-grey-800" />
                            <p className="text-p1 text-grey-800">START DATE</p>
                        </dt>
                        <dd className="text-s1">
                            <span className="text-primary-700">10</span>
                            <span className="text-grey-900"> August 2025</span>
                        </dd>
                    </dl>
                    <dl className="grid gap-1 border-l border-grey-200 pl-5">
                        <dt className="flex items-center gap-2.5">
                            <Calendar size={18} className="[&>*]:stroke-grey-800" />
                            <p className="text-p1 text-grey-800">END DATE</p>
                        </dt>
                        <dd className="text-s1">
                            <span className="text-primary-700">15</span>
                            <span className="text-grey-900"> August 2025</span>
                        </dd>
                    </dl>
                    <dl className="grid gap-1 border-l border-grey-200 pl-5">
                        <dt className="flex items-center gap-2.5">
                            <Location size={18} className="[&>*]:stroke-grey-800" />
                            <p className="text-p1 text-grey-800">LOCATION</p>
                        </dt>
                        <dd className="text-s1">
                            <span className="text-primary-700">Museum of Art</span>
                        </dd>
                    </dl>
                </div>
                <div className="pt-6 flex justify-between gap-5">
                    <div className="px-2.5 py-1 h-fit bg-light-green rounded-full flex items-center gap-1">
                        <TickCircle size={16} className="[&>*]:stroke-green" />
                        <p className="text-p4 text-green">Registration Open</p>
                    </div>
                    <Link href={"/museum/1"}>
                        <Button size={"md"}>
                            Visit us
                            <ArrowRight size={24} />
                        </Button>
                    </Link>
                </div>
            </section>

            {/* Accessibility Note */}
            <article className="grid gap-5 w-full">
                <div className="flex items-center gap-3">
                    <InfoCircle size={24} className="[&>*]:stroke-primary-700" />
                    <h5 className="text-h5 text-grey-900">Accessibility Note</h5>
                </div>
                <p className="text-p1 text-grey-800">♿ Wheelchair Access All entrances, galleries, elevators, and restrooms are wheelchair accessible. Ramps and wide doorways ensure smooth navigation throughout the museum. 🦻 Hearing Assistance We offer assistive listening devices at the front desk. Sign language interpreters can be arranged with advance notice for tours and programs. 👀 Visual Accessibility Large-print guides, Braille materials, and audio descriptions are available upon request. Exhibits include high-contrast signage and adjustable lighting.</p>
            </article>
        </section>
    );

}
