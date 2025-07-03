import { SmartImage } from '@/components/feature/fallback/smart-image';
import { Button } from '@/components/ui/button';
import { formatDate } from '@/utils/format';
import { ArrowRight, Clock, Location } from 'iconsax-reactjs';
import Link from 'next/link';
import React from 'react';

type MuseumEventsProps = {
    eventId: string;
    museum: {
        name: string;
        address: string;
    };
    title: string;
    subTitle: string;
    content: string;
    startDate: string;
    endDate: string;
    imageLinks?: { images: Array<string> };
}

const MuseumEvent: React.FC<MuseumEventsProps> = ({ ...item }) => {

    return (
        <div className="flex flex-col lg:flex-row gap-0 sm:gap-10 justify-between rounded-md bg-grey-50/80 p-5 md:p-10">
            <div className="w-full lg:w-1/2 flex flex-col max-h-[30rem] rounded-md gap-6">
                <div className="relative overflow-hidden border-4 border-white rounded-md">
                    {item?.museum?.name &&
                        <div className="absolute left-0 top-0 w-fit max-w-4/5 z-10 rounded-ee-md rounded-ss-md bg-primary-700">
                            <h4 className="text-s2 line-clamp-1 text-white px-5 py-1">{item?.museum?.name}</h4>
                        </div>
                    }
                    {item?.imageLinks?.images?.filter((_, idx) => idx === 0).map((img, idx) => (
                        <div key={idx} className={`rounded-md ${(item?.imageLinks?.images.length || 0) > 2 ? "h-56 sm:h-44" : "h-56 sm:h-94"}`}>
                            <SmartImage
                                src={img || ""}
                                fallbackSrc={`https://placehold.co/500x500/dadada/a1a1a1?text=${item?.title || ""}`}
                                className={`w-full h-full object-cover rounded-md`}
                                width={550}
                                height={180}
                                alt="Event"
                            />
                        </div>
                    ))}
                </div>

                {item?.imageLinks?.images && item?.imageLinks?.images.length > 2 &&
                    <div className="hidden sm:flex flex-col sm:flex-row gap-6">
                        {item?.imageLinks?.images?.filter((_, idx) => (idx > 0 && idx <= 2)).map((img, idx) => (
                            <div key={idx} className={`rounded-md ${item?.imageLinks?.images.length == 2 ? "w-full" : "w-full md:max-w-1/2"}`}>
                                <SmartImage
                                    key={idx}
                                    src={img}
                                    fallbackSrc={`https://placehold.co/500x500/dadada/a1a1a1?text=${item?.title || ""}`}
                                    className={`h-44 w-full border-4 border-white object-cover rounded-md`}
                                    width={250}
                                    height={180}
                                    alt="Event"
                                />
                            </div>
                        ))}
                    </div>
                }
            </div>

            <article className="w-full lg:w-1/2 pt-5 sm:pt-0 flex flex-col gap-5">
                <div className="grid gap-2 w-full">
                    <h3 className="text-2xl sm:text-[2rem] font-bold leading-normal text-grey-900 line-clamp-1">{item?.title || ""}</h3>
                    <h5 className="text-xl sm:text-2xl font-bold leading-normal text-grey-900 line-clamp-1">{item?.subTitle || ""}</h5>
                </div>
                <p className="text-p1 h-18 lg:h-24 text-grey-800 line-clamp-3 lg:line-clamp-4">{item?.content || ""}</p>
                <div className="w-full">
                    <div className="flex items-start gap-2 border-t pt-5">
                        <Clock size={20} className="[&>*]:stroke-primary-700" />
                        <p className="text-p1">{formatDate(item?.startDate)} - {formatDate(item?.endDate)}</p>
                    </div>
                    <div className="flex items-start gap-2 pt-3">
                        <Location size={20} className="[&>*]:stroke-primary-700" />
                        <p className="text-p1 line-clamp-1">{item?.museum?.address}</p>
                    </div>
                </div>
                <Link href={`/events/${item?.eventId}`} className="mt-3 w-fit">
                    <Button size="md">
                        Read more
                        <ArrowRight size={24} className="stroke-white" />
                    </Button>
                </Link>
            </article>
        </div >
    );
};

export default MuseumEvent;
