import HeadingTitle from "@/components/feature/label/heading-title";
import Image from "next/image";
import { FC } from "react"

export const Landscape: FC = () => {
    const landscapes = [
        { image: "/card/event-1.jpg" },
        { image: "/card/event-2.jpg" },
        { image: "/card/event-3.jpg" },
        { image: "/card/event-2.jpg" },
        { image: "/card/event-1.jpg" },
        { image: "/card/event-3.jpg" },
        { image: "/card/event-1.jpg" },
    ];

    return (
        <section className="grid gap-4">
            <div className="relative z-10">
                <HeadingTitle title="MUSEUM LANDSCAPE" className="text-center" />
            </div>
            <div className="w-full relative">
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white w-[105%] h-24 rounded-[35%_35%_50%_50%]"></div>
                <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 bg-white w-[105%] h-24 rounded-[50%_50%_35%_35%]"></div>
                <div className="overflow-auto hidden-scroll snap-x touch-pan-x flex w-full gap-8">
                    {landscapes && landscapes.map((item, idx) => (
                        <Image key={idx} src={item.image} className="basis-1/4 snap-start object-cover" width={340} height={350} alt="Landscape" />
                    ))}
                </div>
            </div>
        </section>
    );
}
