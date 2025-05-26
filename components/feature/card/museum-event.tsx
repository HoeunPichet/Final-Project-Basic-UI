import { Button } from '@/components/ui/button';
import { ArrowRight, Clock, Location } from 'iconsax-reactjs';
import Image from 'next/image';
import Link from 'next/link';
import React, { FC } from 'react';

const MuseumEvent: FC = () => {

    return (
        <div className="flex flex-col lg:flex-row gap-10 justify-between">
            <div className="w-full lg:w-1/2 flex flex-col p-6 md:p-10 rounded-md bg-primary-50 gap-6">
                <div className="relative overflow-hidden">
                    <div className="absolute left-0 top-0 rounded-ee-md rounded-ss-md bg-primary-700">
                        <h4 className="text-s2 text-white px-5 py-1">NATIONAL MUSEUM OF CAMBODIA</h4>
                    </div>
                    <Image
                        src="/card/event-1.jpg"
                        className="w-full h-[180px] object-cover rounded-md"
                        width={550}
                        height={180}
                        alt="Event 1"
                    />
                </div>
                <div className="flex flex-col sm:flex-row gap-6">
                    <Image
                        src="/card/event-2.jpg"
                        className="w-full md:max-w-1/2 h-[180px] object-cover rounded-md"
                        width={250}
                        height={180}
                        alt="Event 2"
                    />
                    <Image
                        src="/card/event-3.jpg"
                        className="w-full md:max-w-1/2 h-[180px] object-cover rounded-md"
                        width={250}
                        height={180}
                        alt="Event 3"
                    />
                </div>
            </div>

            <article className="w-full lg:w-1/2 pt-6 md:pt-10 flex flex-col gap-5">
                <h3 className="text-h3 text-grey-900 line-clamp-2">International Museum Day</h3>
                <h5 className="text-h5 text-grey-900 line-clamp-2">
                    A Global Celebration of Museums and Their Impact
                </h5>
                <p className="text-p1 text-grey-800 line-clamp-4">
                    International Museum Day (IMD) is an annual event held on May 18 , organized by the International Council of Museums (ICOM) in cooperation with UNESCO. This special day unites museums, cultural institutions, and communities around the world to highlight the essential role that museums play in preserving heritage, promoting education, fostering intercultural dialogue, and driving sustainable development
                </p>
                <div className="w-full">
                    <div className="flex items-start gap-2 border-b pb-5">
                        <Clock size={20} className="[&>*]:stroke-primary-700" />
                        <p className="text-p1">12 January 2025 - 27 February 2024</p>
                    </div>
                    <div className="flex items-start gap-2 pt-5">
                        <Location size={20} className="[&>*]:stroke-primary-700" />
                        <p className="text-p1">
                            No. 24, Street 562, Sangkat Boeung Kak I, Khan Toul Kork, Phnom Penh, Cambodia
                        </p>
                    </div>
                </div>
                <Link href={"/events/1"} className="mt-3">
                    <Button size="md">
                        Read more
                        <ArrowRight size={24} className="stroke-white" />
                    </Button>
                </Link>
            </article>
        </div>
    );
};

export default MuseumEvent;
