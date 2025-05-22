import { ArrowLeft2, ArrowRight2 } from "iconsax-reactjs";
import Image from "next/image";
import { FC } from "react";

const eventImages = [
    { id: 1, image: "/card/event-1.jpg" },
    { id: 2, image: "/card/event-2.jpg" },
    { id: 3, image: "/card/event-3.jpg" },
    { id: 4, image: "/card/event-1.jpg" },
    { id: 5, image: "/card/event-2.jpg" },
    { id: 6, image: "/card/event-3.jpg" },
    { id: 7, image: "/card/event-1.jpg" },
    { id: 8, image: "/card/event-2.jpg" },
];

export const EventPhoto: FC = () => {
    return (
        <section className="grid w-full gap-10">
            <Image src={"/card/event-1.jpg"} className="rounded-md object-cover w-full h-[31rem]" width={900} height={540} alt="Event" />
            <div className="w-full relative">
                <button type="button" className="absolute -left-3 top-1/2 z-10 -translate-y-1/2 bg-white shadow-600 w-6 h-6 rounded-full flex items-center justify-center">
                    <ArrowLeft2 size={20} className="[&>*]:stroke-grey-900" />
                </button>
                <div className="hidden-scroll relative flex overflow-auto w-full gap-5">
                    {eventImages && eventImages.map((img, ind) => (
                        <Image key={img.id} src={img.image} className={`rounded-md object-cover ${ind == 0 ? "border-2 border-primary-700" : ""}`} width={110} height={110} alt="Event" />
                    ))}
                </div>
                <button type="button" className="absolute -right-3 top-1/2 z-10 -translate-y-1/2 bg-white shadow-600 w-6 h-6 rounded-full flex items-center justify-center">
                    <ArrowRight2 size={20} className="[&>*]:stroke-grey-900" />
                </button>
            </div>
        </section>
    );

}
