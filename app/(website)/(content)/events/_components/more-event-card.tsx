import { EmptyData } from "@/components/feature/fallback/empty-data";
import { SmartImage } from "@/components/feature/fallback/smart-image";
import { CalendarRemove } from "iconsax-reactjs";
import Link from "next/link";

type MoreEventCard = {
    eventId: string;
    title: string;
    subTitle: string;
    content: string;
    status: string;
    imageLinks: { images: string[] };
}

type MoreEventComponentProps = {
    items: MoreEventCard[];
    message: string;
};

export const MoreEventCard: React.FC<MoreEventComponentProps> = ({ items, message }) => {
    return (
        <div className="w-full grid grid-cols-1 min-[840px]:grid-cols-2 xl:grid-cols-1 gap-5 xl:gap-3">
            {items && items.map(item => (
                <Link key={item.eventId} href={`/events/${item.eventId}`} className="flex w-full gap-6 overflow-hidden border border-grey-100 rounded-md relative p-2">
                    <div className="absolute right-0 top-0 w-2 h-full bg-primary-700"></div>
                    <div className="w-28 h-28 shrink-0">
                        <SmartImage src={item.imageLinks.images[0]} className="!bg-grey-50 rounded-md w-full h-full object-cover" width={104} height={104} alt={item.title} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <h6 className="text-s2 text-grey-900 line-clamp-1">{item.title}</h6>
                        <p className="text-p1 text-grey-800 line-clamp-2">{item.content}</p>
                        {item.status === "UPCOMING" && (
                            <div className="w-fit px-3 py-1 bg-light-blue rounded-full">
                                <p className="text-c2 text-blue">Coming soon</p>
                            </div>
                        )}
                        {item.status === "ONGOING" && (
                            <div className="w-fit px-3 py-1 bg-light-green rounded-full">
                                <p className="text-c2 text-green">Ongoing</p>
                            </div>
                        )}
                    </div>
                </Link>
            ))}
            {(!items || items.length === 0) && (
                <EmptyData title="No Events" description={message} icon={<CalendarRemove size={40} className="[&>*]:stroke-grey-800" />} />
            )}
        </div>
    )
}
