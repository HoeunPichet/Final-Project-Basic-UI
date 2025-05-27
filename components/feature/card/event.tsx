import { Calendar } from "iconsax-reactjs";
import Image from "next/image";
import Link from "next/link";

type EventProps = {
    id: number;
    title: string;
    subtitle: string;
    image: string;
    description?: string;
    startDate: string;
    endDate: string;
}

type EventComponentProps = {
    items: EventProps[];
};

const Events: React.FC<EventComponentProps> = ({ items }) => {
    return (
        <>
            {items && items.map(item => (
                <Link key={item.id} href={`/events/${item.id}`} className="overflow-hidden shadow-300 rounded-md">
                    <div className="relative">
                        <Image src={item.image} className="w-full h-72 object-cover" width={400} height={280} alt={item.title} />
                        <div className="absolute top-0 left-0 w-full h-full bg-black/40"></div>
                        <div className="absolute left-7 bottom-5 w-full pr-14 flex flex-col gap-2">
                            <h4 className="text-h4 drop-shadow-500 text-white line-clamp-1">
                                {item.title}
                            </h4>
                            <div className="w-2/5 h-px bg-gradient-to-r from-transparent via-yellow to-transparent"></div>
                            <p className="text-p5 drop-shadow-500 text-white line-clamp-1">
                                {item.subtitle}
                            </p>
                        </div>
                    </div>
                    <div className="grid w-full p-7 gap-5">
                        <div className="w-full h-px bg-gradient-to-r from-transparent via-primary-700 to-transparent"></div>
                        <p className="text-grey-800 text-p1 line-clamp-3">{item.description}</p>
                        <div className="flex gap-2 items-center">
                            <Calendar className="[&>*]:stroke-primary-700" />
                            <dl className="flex gap-1">
                                <dt className="text-p1 text-grey-900">Date:</dt>
                                <dd className="text-s2 text-primary-700">{item.startDate}</dd>
                                <dd className="text-s2 text-grey-900">-</dd>
                                <dd className="text-s2 text-primary-700">{item.endDate}</dd>
                            </dl>
                        </div>
                        <div className="w-full h-px bg-gradient-to-r from-transparent via-primary-700 to-transparent"></div>
                    </div>

                </Link>
            ))}
        </>
    );
};
export default Events;
