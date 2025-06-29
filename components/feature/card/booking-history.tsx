import { Button } from "@/components/ui/button";
import Link from "next/link";

import { SmartImage } from "../fallback/smart-image";
import { BookingPopup } from "../dialog/booking-server";


export type BookingHistoryProps = {
    bookingId: string;
    museumName: string;
    museumId: string;
    bookingType: string;
    totalPrice: string | 0;
    ticketStatus: string;
    museumBanner: string | "";
    museumDescription: string | "";
}

type BookingHistoryComponentProps = {
    items: BookingHistoryProps[];
};

const BookingHistory: React.FC<BookingHistoryComponentProps> = ({ items }) => {
    console.log("items")
    return (
        <>
            <div className="grid lg:grid-cols-1 w-full gap-4 xl:gap-10">
                {items && items.map(item => (
                    <div key={item.bookingId} className="max-w-full bg-white rounded-[10px] shadow-sm overflow-hidden">
                        <div className="flex flex-col lg:flex-row">
                            {/* Image Section */}
                            <div className="w-full lg:w-70 h-45 shrink-0">
                                <SmartImage
                                    src={item?.museumBanner}
                                    alt={item?.museumName || ""}
                                    className="w-full h-full object-cover rounded-t-lg lg:rounded-l-lg lg:rounded-t-none"
                                    width={500}
                                    height={500}
                                    showSkeleton
                                />
                            </div>
                            
                            {/* Content Section */}
                            <div className="flex flex-col lg:flex-row flex-1 p-5">
                                <div className="flex-1">
                                    {/* Dynamic Title */}
                                    <div className="">
                                        <h2 className="text-h5 text-grey-900 mb-2">{item?.museumName || ""}</h2>
                                        {/* Description */}
                                        <p className="text-p3 text-grey-700 mb-6 line-clamp-2 w-full lg:w-1/2">{item?.museumDescription}</p>
                                    </div>
                                    <div className="flex flex-col sm:flex-row gap-4">
                                        <Link href={`/profile/booking-history/${item?.bookingId}`} className="text-primary-700 hover:text-primary-800 transition-colors">
                                            <Button size={"md"} className="w-full sm:w-auto">
                                                Booking Details
                                            </Button>
                                        </Link>
                                        <BookingPopup buttonSize="md" buttonVariant="outline" buttonText="Booking again" textClassName="text-btb-sm" museumId={item?.museumId}/>
                                    </div>
                                </div>
                                
                                {/* Price and Status Section */}
                                <div className="flex flex-col items-start lg:items-end p-5 lg:p-0 lg:pl-5 justify-end mt-4 lg:mt-0">
                                    {/* Ticket Price */}
                                    <div className="text-h5 text-grey-900 mb-4">
                                        ${item?.totalPrice || 0}
                                    </div>
                                    <div className="flex flex-col gap-2 w-full lg:w-auto">
                                        {/* Ticket Status */}
                                        <div className={`text-c2 p-2 text-center rounded-[10px] ${item.ticketStatus.trim() === 'used' ? 'bg-green-100 text-green-800' : item.ticketStatus.trim() === 'VALID' ? 'text-primary-600  bg-primary-50' : 'text-primary-700'}`}>
                                            {item.ticketStatus}
                                        </div>
                                        {/* Booking Type */}
                                        <div className="text-c2 text-grey-900 p-2 text-center bg-grey-50 rounded-[10px]">
                                            {item.bookingType || "Undefind"}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
export default BookingHistory;
