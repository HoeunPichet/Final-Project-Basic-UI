import Image from "next/image";
import Favorite from "../button/favorite";
import { BookingPopup } from "../dialog/booking-popup";
import { Clock, Location, Message, Ticket } from "iconsax-reactjs";

export type FavoriteMuseumProps = {
    id: number;
    name: string;
    image: string;
    address: string;
    openHour: string;
    isFavorite: boolean;
    email?: string;
}
type FavoriteMuseumComponentProps = {
    items: FavoriteMuseumProps[];
};

const FavoriteMuseum: React.FC<FavoriteMuseumComponentProps> = ({ items }) => {
    return (
        <>
         <h1 className="text-s1 text-grey-900 border-b-1 border-b-grey-100 pb-5 mb-6">Favorite Museum</h1>
        <div className="grid lg:grid-cols-4 w-full gap-7 xl:gap-8">
            {items && items.map(item => (
                <div key={item.id} className="max-w-80 mx-auto bg-white rounded-[10px] shadow-md overflow-hidden">
                    {/* Image Section */}
                    <div className="relative">
                        <Image
                            src={item?.image}
                            alt={item?.name}
                            className="w-full h-48 object-cover"
                            width={500}
                            height={300}

                        />
                        {/* Heart Icon - Now Dynamic */}
                        <div
                            className="absolute top-1 right-1 p-2"
                        >
                            <Favorite id={item.id} isFavorite={item.isFavorite} />
                        </div>
                    </div>
                    {/* Content Section */}
                    <div className="flex flex-col p-4">
                        {/* Dynamic Title */}
                        <h2 className="text-s1 text-grey-900 mb-4 line-clamp-1">{item.name}</h2>
                        {/* Contact Information */}
                        <div className="space-y-3 mb-6">
                            {/* Email - Only show if available */}
                            {item.email && (
                                <div className="flex items-center gap-3 text-grey-900">
                                    <Message size={24} className="text-primary-700" />
                                    <span className="text-p3">{item.email}</span>
                                </div>
                            )}

                            {/* Address - Dynamic */}
                            
                             {item.email && (
                                <div className="flex items-center text-grey-900 gap-3">
                                <Location size={24} className="text-primary-700 shrink-0" />
                                <span className="text-p3 line-clamp-1">{item.address}</span>
                            </div>
                            )}

                            {/* Opening Hours - Dynamic */}
                            <div className="flex items-center text-grey-900 gap-3">
                                <Clock size={24} className="text-primary-700" />
                                <span className="text-p3">Open: {item.openHour}</span>
                            </div>
                        </div>
                        {/* Book Now Button */}
                        <div className="flex justify-end">
                        <BookingPopup buttonIcon={<Ticket size={24} className="text-white" />} buttonSize="md" buttonVariant="default" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
        </>
    );
};
export default FavoriteMuseum;