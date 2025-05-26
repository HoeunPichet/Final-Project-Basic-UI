import Image from "next/image";
import Link from "next/link";

type MoreEventCard = {
    id: number;
    title: string;
    subtitle: string;
    image: string;
    soon: boolean;
}

type MoreEventComponentProps = {
    items: MoreEventCard[];
};

export const MoreEventCard: React.FC<MoreEventComponentProps> = ({ items }) => {
    return (
        <div className="w-full grid gap-3">
            {items && items.map(item => (
                <Link key={item.id} href={`/events/${item.id}`} className="flex w-full gap-6 overflow-hidden border border-grey-100 rounded-md relative p-2">
                    <div className="absolute right-0 top-0 w-2 h-full bg-primary-700"></div>
                    <Image src={item.image} className="rounded-md w-26 h-26 object-cover shrink-0" width={104} height={104} alt={item.title} />
                    <div className="flex flex-col gap-2">
                        <h6 className="text-s2 text-grey-900 line-clamp-1">{item.title}</h6>
                        <p className="text-p1 text-grey-800 line-clamp-2">{item.subtitle}</p>
                        {item.soon ? (
                            <div className="w-fit px-2.5 py-0.5 bg-light-blue rounded-full">
                                <p className="text-c3 text-blue">Coming soon</p>
                            </div>
                        ) : (
                            <div className="w-fit px-2.5 py-0.5 bg-light-green rounded-full">
                                <p className="text-c3 text-green">Ongoing</p>
                            </div>
                        )}
                    </div>
                </Link>
            ))}
        </div>
    )
}
