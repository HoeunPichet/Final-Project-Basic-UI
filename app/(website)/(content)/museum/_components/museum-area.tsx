import { Clock, Location, Star1 } from 'iconsax-reactjs';
import Image from 'next/image';
import React from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Favorite from '@/components/feature/button/favorite';

export type MuseumAreaProps = {
    id: number;
    name: string;
    image: string;
    address: string;
    distance: string;
    isFavorite: boolean;
    rating: string;
    openHour: string;
    review: number;
}

type MuseumAreaComponentProps = {
    items: MuseumAreaProps[];
};

const MuseumArea: React.FC<MuseumAreaComponentProps> = ({ items }) => {

    return (
        <div className="grid lg:grid-cols-2 w-full gap-7 xl:gap-10">
            {items && items.map(item => (
                <div key={item.id} className="w-full flex items-center gap-8 overflow-hidden rounded-md bg-white shadow-400">
                    <Image src={item.image} className="w-50 min-h-50 h-full" width={200} height={200} alt={item?.name} />
                    <div className="basis-full h-full flex flex-col gap-2 xl:gap-2.5 relative py-5 pr-5">
                        <div className="absolute right-5 top-3">
                            <Favorite id={item.id} isFavorite={item.isFavorite} />
                        </div>
                        <h6 className="text-h6 line-clamp-1 pr-12">{item.name}</h6>
                        <div className="rounded-full bg-primary-700 h-1 w-16"></div>
                        <div className="flex items-center gap-2.5">
                            <Location size={18} className="shrink-0 [&>*]:stroke-primary-700" />
                            <p className="text-p1 text-grey-800 line-clamp-2">{item.address}</p>
                            <span className="shrink-0 text-p4 rounded-full px-2.5 py-0.5 bg-primary-50 text-primary-700">{item.distance}</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                            <Clock size={18} className="shrink-0 [&>*]:stroke-primary-700" />
                            <p className="text-p1 text-grey-800 line-clamp-2">Open today: <span className="text-s2 text-slate-darker">{item.openHour}</span></p>
                        </div>
                        <div className="flex justify-between gap-3">
                            <div className="flex items-center gap-2.5">
                                <Star1 size={20} className="fill-yellow [&>*]:stroke-yellow" />
                                <p className="text-s2 text-primary-700">{item.rating} <span className="text-p1 text-grey-800">({item.review})</span></p>
                            </div>
                            <Link href={`/museum/${item.id}`}>
                                <Button size={'sm'}>View Detail</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default MuseumArea;
