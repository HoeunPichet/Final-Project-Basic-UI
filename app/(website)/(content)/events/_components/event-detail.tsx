import { EventPhoto } from "./event-photo";
import { ArrowRight, Calendar, CalendarAdd, CalendarRemove, CalendarTick, InfoCircle, Location } from "iconsax-reactjs";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { apiRequest } from "@/utils/api";
import { ApiResponse } from "@/types/response";
import { formatDate } from "@/utils/format";

type EventPros = {
    eventId: string;
    title: string;
    subTitle: string;
    content: string;
    startDate: string;
    endDate: string;
    imageLinks: { images: string[] };
    curator: string;
    status?: string;
    accessibilityNote: string;
    museum: {
        museumId: string;
        name: string;
    };
};

export const EventDetail: React.FC<{ eventId: string }> = async ({ eventId }) => {
    const responseEvent = await apiRequest<ApiResponse<EventPros>>(
        `/events/${eventId}`);
    const event = responseEvent?.payload;

    const formattedStartDate = formatDate(event?.startDate ?? ''); // e.g., "10 August 2025"
    const [startDay, ...startRest] = formattedStartDate.split(" ");

    const formattedEndDate = formatDate(event?.endDate ?? ''); // e.g., "15 August 2025"
    const [endDay, ...endRest] = formattedEndDate.split(" ");

    return (
        <section className="col-span-full xl:col-span-2 grid gap-10 content-start">
            <div className="grid gap-5">
                {/* Title */}
                <div className="flex flex-col gap-1.5">
                    <h3 className="text-2xl sm:text-[2rem] font-bold leading-normal text-grey-900">{event?.title || "N/A"}</h3>
                    <p className="text-p3 text-grey-800">Managed by <span className="text-p4 text-primary-700">{event?.curator}</span></p>
                </div>

                {/* Event Photo */}
                {event?.imageLinks?.images && event?.imageLinks?.images.length > 0 &&
                    <EventPhoto images={event?.imageLinks?.images} />
                }
            </div>

            {/* Content Detail */}
            <article className="grid gap-5 w-full">
                <h5 className="text-h5 text-grey-900">{event?.subTitle || "N/A"}</h5>
                <p className="text-p1 text-grey-800 whitespace-pre-line">{event?.content || "N/A"}</p>
            </article>

            {/* Date and Location */}
            <section className="p-5 md:py-6 md:px-10 md:bg-white shadow-600 rounded-lg border-t-8 md:border-t-0 md:border-l-8 border-primary-700">
                <div className="grid min-[500px]:grid-cols-2 md:grid-cols-3 gap-5 pb-6 border-b border-grey-200">
                    <dl className="grid gap-1 px-5 py-4 rounded-lg md:rounded-none bg-grey-50/80 md:bg-white">
                        <dt className="flex items-center gap-2.5">
                            <Calendar size={18} className="[&>*]:stroke-grey-800" />
                            <p className="text-p1 text-grey-800">START DATE</p>
                        </dt>
                        <dd className="text-s1">
                            <span className="text-primary-700">{startDay}</span>
                            <span className="text-grey-900"> {startRest.join(" ")}</span>
                        </dd>
                    </dl>
                    <dl className="grid gap-1 px-5 py-4 rounded-lg md:rounded-none bg-grey-50/80 md:bg-white md:border-l border-grey-200 md:pl-5">
                        <dt className="flex items-center gap-2.5">
                            <Calendar size={18} className="[&>*]:stroke-grey-800" />
                            <p className="text-p1 text-grey-800">END DATE</p>
                        </dt>
                        <dd className="text-s1">
                            <span className="text-primary-700">{endDay}</span>
                            <span className="text-grey-900"> {endRest.join(" ")}</span>
                        </dd>
                    </dl>
                    <dl className="min-[500px]:col-span-2 md:col-span-1 grid gap-1 px-5 py-4 rounded-lg md:rounded-none bg-grey-50/80 md:bg-white md:border-l border-grey-200 md:pl-5">
                        <dt className="flex items-center gap-2.5">
                            <Location size={18} className="[&>*]:stroke-grey-800" />
                            <p className="text-p1 text-grey-800">LOCATION</p>
                        </dt>
                        <dd className="text-s1">
                            <span className="text-primary-700">{event?.museum?.name}</span>
                        </dd>
                    </dl>
                </div>
                <div className="pt-6 flex flex-wrap justify-between gap-5">
                    {event?.status == "ONGOING" &&
                        <div className="px-2.5 py-1 h-fit bg-light-green rounded-full flex items-center gap-1">
                            <CalendarTick size={16} className="[&>*]:stroke-green" />
                            <p className="text-p4 text-green">Event is ongoing</p>
                        </div>
                    }
                    {event?.status == "UPCOMING" &&
                        <div className="px-2.5 py-1 h-fit bg-light-blue rounded-full flex items-center gap-1">
                            <CalendarAdd size={16} className="[&>*]:stroke-blue" />
                            <p className="text-p4 text-blue">Event is upcoming</p>
                        </div>
                    }
                    {event?.status != "ONGOING" && event?.status != "UPCOMING" &&
                        <div className="px-2.5 py-1 h-fit bg-primary-50 rounded-full flex items-center gap-1">
                            <CalendarRemove size={16} className="[&>*]:stroke-primary-700" />
                            <p className="text-p4 text-primary-700">Event ended</p>
                        </div>
                    }
                    <Link href={`/museum/${event?.museum?.museumId}?tab=events`} className="grow-1 min-[400px]:grow-0">
                        <Button size={"md"} className="w-full">
                            Visit us
                            <ArrowRight size={24} />
                        </Button>
                    </Link>
                </div>
            </section>

            {/* Accessibility Note */}
            {event?.accessibilityNote &&
                <article className="grid gap-5 w-full">
                    <div className="flex items-center gap-3">
                        <InfoCircle size={24} className="[&>*]:stroke-primary-700" />
                        <h5 className="text-h5 text-grey-900">Accessibility Note</h5>
                    </div>
                    <p className="text-p1 text-grey-800 whitespace-pre-line">{event?.accessibilityNote || ""}</p>
                </article>
            }
        </section>
    );

}
