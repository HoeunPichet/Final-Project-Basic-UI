import ScheduleMuseum from "@/app/(admin)/museum-owner/museum/_components/schedule-museum";
import Innercard from "@/components/feature/card/inner-card";
import TrendCard from "@/components/feature/card/trend-card";
import { SmartImage } from "@/components/feature/fallback/smart-image";
import { MarkMap } from "@/components/feature/lib/mark-map";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
import { BookingAnalyticProps } from "@/types/booking";
import { EventProps } from "@/types/events";
import { Museum, MuseumStatProps } from "@/types/museum";
import { ApiResponse } from "@/types/response";
import { SchedulesProps } from "@/types/schedules";
import { TicketInfoProps } from "@/types/ticket";
import { ArtifactZoneProps } from "@/types/zone";
import { apiRequest } from "@/utils/api";
import { formatDate, formatPhoneNumber } from "@/utils/format";
import {
    Call,
    Location,
    Message,
    Profile2User,
    TickCircle,
    Ticket,
} from "iconsax-reactjs";
import { SendMessage } from "./send-message";

type MuseumApproveProps = {
    museum: Museum | null;
    events: EventProps[];
    schedules: SchedulesProps[];
    tickets: TicketInfoProps | null;
};

export const MuseumApprove: React.FC<MuseumApproveProps> = async ({
    museum,
    events,
    schedules,
    tickets,
}) => {
    const safeEvents = Array.isArray(events) ? events : [];

    const response = await apiRequest<ApiResponse<MuseumStatProps>>(
        `/favorites/stat/${museum?.museumId}`
    );

    const responseArtifactZone = await apiRequest<
        ApiResponse<ArtifactZoneProps>
    >(`/zones/admin/museum/${museum?.museumId}`);

    const responseBookingAnalytic = await apiRequest<
        ApiResponse<BookingAnalyticProps>
    >(`/bookings/admin/museum/${museum?.museumId}`);

    const artifactZone = responseArtifactZone?.payload || null;
    const bookingAnalytic = responseBookingAnalytic?.payload || null;

    const stat = response?.payload || null;

    return (
        <>
            {/* Museum Banner */}
            <div className="grid w-full bg-white shadow-600 relative rounded-md">
                <div className="absolute z-10 top-0 left-0 w-full h-full bg-black/30 flex items-center justify-center drop-shadow-600">
                    <h3 className="text-h3 text-white">{museum?.name || ""}</h3>
                </div>
                <div className="w-full h-62">
                    <SmartImage
                        src={museum?.bannerLink || ""}
                        fallbackSrc={`https://placehold.co/500x500/f3f3f3/a1a1a1?text=${
                            museum?.name || ""
                        }`}
                        className="w-full rounded-md h-full object-center object-cover"
                        width={1440}
                        height={400}
                        alt="Museum Banner"
                    />
                </div>
                <div className="absolute left-5 -bottom-5 w-36 h-36 z-20">
                    <SmartImage
                        src={museum?.logoLink || ""}
                        fallbackSrc="/profile/default.jpg"
                        width={200}
                        height={200}
                        alt="Profile"
                        className="rounded-full border-4 w-36 h-36 object-cover"
                    />
                </div>
            </div>

            {/* Trend Card */}
            <div className="grid w-full grid-cols-3 gap-7">
                <TrendCard
                    title="Total Followers"
                    amount={stat?.totalFollowers?.value || 0}
                    icon={<Profile2User />}
                    percent={stat?.totalFollowers?.percentageChange || 0}
                />
                <TrendCard
                    title="New Followers"
                    amount={stat?.newFollowers?.value || 0}
                    icon={<Profile2User />}
                    percent={stat?.newFollowers?.percentageChange || 0}
                />
                <TrendCard
                    title="New Bookings"
                    amount={stat?.newBooking?.value || 0}
                    icon={<Ticket />}
                    percent={stat?.newBooking?.percentageChange || 0}
                />
            </div>

            <div className="grid grid-cols-5 w-full gap-7 content-start">
                <div className="col-span-3 grid gap-7 content-start">
                    {/* About the Museum */}
                    <Innercard className="gap-5">
                        <h6 className="text-s1 text-grey-900">
                            About the Museum
                        </h6>
                        <p className="text-p1 text-grey-800 whitespace-pre-line">
                            {museum?.description || ""}
                        </p>
                        <div className="flex gap-7 w-full">
                            <dl className="flex gap-2">
                                <dt className="text-s2 text-grey-900">
                                    Category:
                                </dt>
                                <dd className="text-p2 text-grey-600">
                                    {museum?.museumCategory?.name || "N/A"}
                                </dd>
                            </dl>
                            <dl className="flex gap-2">
                                <dt className="text-s2 text-grey-900">
                                    Zones:
                                </dt>
                                <dd className="text-p2 text-primary-700">
                                    {artifactZone?.zones || 0}
                                </dd>
                            </dl>
                            <dl className="flex gap-2">
                                <dt className="text-s2 text-grey-900">
                                    Artifacts:
                                </dt>
                                <dd className="text-p2 text-primary-700">
                                    {artifactZone?.artifacts || 0}
                                </dd>
                            </dl>
                        </div>
                        <div className="flex gap-7 w-full">
                            <dl className="flex gap-2">
                                <dt className="text-s2 text-grey-900">
                                    Created:
                                </dt>
                                <dd className="text-p2 text-primary-700">
                                    {formatDate(museum?.createdAt || "N/A")}
                                </dd>
                            </dl>
                            <dl className="flex gap-2">
                                <dt className="text-s2 text-grey-900">
                                    Last Updated:
                                </dt>
                                <dd className="text-p2 text-primary-700">
                                    {formatDate(museum?.updatedAt || "N/A")}
                                </dd>
                            </dl>
                        </div>
                        <div className="flex items-center gap-2 rounded-md w-fit px-3 py-1.5 bg-light-green">
                            <TickCircle
                                size={20}
                                className="[&>*]:fill-green [&>*:first-child]:stroke-green [&>*]:stroke-white"
                            />
                            <span className="text-p3 text-grey-900">
                                Approved
                            </span>
                        </div>
                    </Innercard>
                    {/* Events */}
                    <Innercard className="gap-5">
                        <h5 className="text-s1 text-grey-900">Latest Events</h5>

                        {safeEvents.length > 0 ? (
                            safeEvents.slice(0, 2).map((event, index) => (
                                <div
                                    key={index}
                                    className="rounded-md border border-grey-400 p-5 grid w-full gap-5"
                                >
                                    <h6 className="text-s1 text-grey-900">
                                        {event?.title || "N/A"}
                                    </h6>
                                    <span className="text-p5 text-grey-600">
                                        {formatDate(event?.startDate || "")} -{" "}
                                        {formatDate(event?.endDate || "")}
                                    </span>
                                    <p className="text-p1 text-grey-800 line-clamp-5">
                                        {event.accessibilityNote}
                                    </p>
                                    <div className="ml-auto w-fit rounded-md bg-primary-50 px-6 py-3">
                                        <span className="text-p2 text-primary-700">
                                            {event?.curator || "N/A"}
                                        </span>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-p1 text-grey-600">
                                No events available
                            </p>
                        )}
                    </Innercard>
                    {/* Message to Museum */}
                    {/* <Innercard className="gap-5">
                        <h5 className="text-s1 text-grey-900">
                            Message to Museum
                        </h5>
                        <Input placeholder="Send direct message to museum" />
                        <div className="ml-auto">
                            <Button>
                                <Message size={24} color="#fff" />
                                Send Message
                            </Button>
                        </div>
                    </Innercard> */}
                    
                    <SendMessage museumEmail={museum?.appUserRegister?.email} museumName={museum?.name}/>
                </div>
                <div className="col-span-2 grid gap-7 content-start">
                    {/* Booking Analytics */}
                    <Innercard className="gap-5">
                        <h5 className="text-s1 text-grey-900">
                            Booking Analytics
                        </h5>
                        {/* Recent Bookings */}
                        <h6 className="text-p2 text-grey-600">
                            Recent Bookings
                        </h6>
                        <div className="grid w-full gap-5">
                            {/* Local */}
                            <div className="flex items-center justify-between w-full gap-5 rounded-md p-5 bg-slate-light">
                                <div className="grid gap-2">
                                    <p className="text-p1 text-grey-900">
                                        Local Visitors
                                    </p>
                                    <span className="text-p3 text-grey-600">
                                        {formatDate(
                                            bookingAnalytic?.localVisitors
                                                ?.bookingDate || "N/A"
                                        )}
                                    </span>
                                </div>
                                <p className="text-p2 text-grey-900">
                                    <span className="text-primary-700">
                                        {bookingAnalytic?.localVisitors
                                            ?.countVisitors || 0}
                                    </span>{" "}
                                    visitors
                                </p>
                            </div>
                            {/* Foreign */}
                            <div className="flex items-center justify-between w-full gap-5 rounded-md p-5 bg-slate-light">
                                <div className="grid gap-2">
                                    <p className="text-p1 text-grey-900">
                                        Foreigner Visitors
                                    </p>
                                    <span className="text-p3 text-grey-600">
                                        {formatDate(
                                            bookingAnalytic?.foreignerVisitors
                                                ?.bookingDate || "N/A"
                                        )}
                                    </span>
                                </div>
                                <p className="text-p2 text-grey-900">
                                    <span className="text-primary-700">
                                        {bookingAnalytic?.foreignerVisitors
                                            ?.countVisitors || 0}
                                    </span>{" "}
                                    visitors
                                </p>
                            </div>
                            {/* Tour */}
                            <div className="flex items-center justify-between w-full gap-5 rounded-md p-5 bg-slate-light">
                                <div className="grid gap-2">
                                    <p className="text-p1 text-grey-900">
                                        Tour Visitors
                                    </p>
                                    <span className="text-p3 text-grey-600">
                                        {formatDate(
                                            bookingAnalytic?.tourVisitors
                                                ?.bookingDate || "N/A"
                                        )}
                                    </span>
                                </div>
                                <p className="text-p2 text-grey-900">
                                    <span className="text-primary-700">
                                        {bookingAnalytic?.tourVisitors
                                            ?.countVisitors || 0}
                                    </span>{" "}
                                    visitors
                                </p>
                            </div>
                        </div>

                        {/* Total Booking types */}
                        <h6 className="text-p2 text-grey-600">
                            Total Booking types
                        </h6>
                        <div className="grid grid-cols-2 gap-5 w-full">
                            <div className="bg-slate-light rounded-md px-5 py-3 flex flex-col items-center justify-center gap-2">
                                <p className="text-p2 text-grey-600">Local</p>
                                <span className="text-h6 text-primary-700">
                                    {bookingAnalytic?.totalLocals || 0}
                                </span>
                            </div>
                            <div className="bg-slate-light rounded-md px-5 py-3 flex flex-col items-center justify-center gap-2">
                                <p className="text-p2 text-grey-600">
                                    Foreigner
                                </p>
                                <span className="text-h6 text-primary-700">
                                    {bookingAnalytic?.totalForeigners || 0}
                                </span>
                            </div>
                        </div>

                        {/* Total Booking */}
                        <h6 className="text-p2 text-grey-600">Total Booking</h6>
                        <div className="grid grid-cols-2 gap-5 w-full">
                            <div className="bg-slate-light rounded-md px-5 py-3 flex flex-col items-center justify-center gap-2">
                                <p className="text-p2 text-grey-600">Tour</p>
                                <span className="text-h6 text-primary-700">
                                    {bookingAnalytic?.totalTours || 0}
                                </span>
                            </div>
                            <div className="bg-slate-light rounded-md px-5 py-3 flex flex-col items-center justify-center gap-2">
                                <p className="text-p2 text-grey-600">
                                    Individual
                                </p>
                                <span className="text-h6 text-primary-700">
                                    {bookingAnalytic?.totalIndividuals || 0}
                                </span>
                            </div>
                        </div>
                    </Innercard>

                    {/* Schedule & Price */}
                    <Innercard className="gap-5">
                        <h5 className="text-s1 text-grey-900">
                            Schedule & Price
                        </h5>
                        {/* Opening Hours */}
                        <h6 className="text-p2 text-grey-600">Opening Hours</h6>
                        <ScheduleMuseum items={schedules || []} />
                        {/* Ticket Prices */}
                        <h6 className="text-p2 text-grey-600">Ticket Prices</h6>
                        <div className="px-5 py-3 rounded-md border border-grey-400 grid gap-2">
                            <div className="flex w-full items-center justify-between">
                                <p className="text-p1 text-grey-900">
                                    {(tickets?.foreignPrice || 0) * 4000} riels
                                    / ${tickets?.foreignPrice}
                                </p>
                                <p className="text-p1 text-grey-900">
                                    Foreigner
                                </p>
                            </div>
                            <div className="flex w-full items-center justify-between">
                                <p className="text-p1 text-grey-900">
                                    {(tickets?.localPrice || 0) * 4000} riels /
                                    ${tickets?.localPrice}
                                </p>
                                <p className="text-p1 text-grey-900">Local</p>
                            </div>
                        </div>
                    </Innercard>

                    {/* Contact Information */}
                    <Innercard className="gap-5">
                        <h6 className="text-s1 text-grey-900">
                            Contact Information
                        </h6>
                        <div className="flex items-center gap-3">
                            <Call
                                size={16}
                                className="[&>*]:stroke-primary-700"
                            />
                            <p className="text-p1 text-grey-900">
                                (+855){" "}
                                {formatPhoneNumber(
                                    museum?.contactNumber || "N/A"
                                )}
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <Message
                                size={16}
                                className="[&>*]:stroke-primary-700"
                            />
                            <p className="text-p1 text-grey-900">
                                {museum?.appUserRegister?.email || "N/A"}
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <Location
                                size={16}
                                className="[&>*]:stroke-primary-700"
                            />
                            <p className="text-p1 text-grey-900">
                                {museum?.address || "N/A"}
                            </p>
                        </div>
                    </Innercard>
                </div>
            </div>

            {/* Google Map */}
            <Innercard className="gap-5">
                <h5 className="text-s1 text-grey-900">Museum Location</h5>
                <div className="w-full h-[26rem] rounded-sm border border-grey-400 overflow-hidden">
                    <MarkMap
                        center={{
                            lat: museum?.lat || 0,
                            lng: museum?.lng || 0,
                        }}
                        zoom={15}
                        markers={[
                            {
                                id: museum?.museumId || "",
                                position: {
                                    lat: museum?.lat || 0,
                                    lng: museum?.lng || 0,
                                },
                                title: museum?.name || "",
                            },
                        ]}
                    />
                </div>
            </Innercard>
        </>
    );
};
