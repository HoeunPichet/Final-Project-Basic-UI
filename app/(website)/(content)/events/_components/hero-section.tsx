import Image from "next/image";
import {formatDateRange} from "@/utils/format";
import {EventPros} from "@/app/(website)/(content)/events/page";

type HeroSectionProps = {
    event: EventPros;
}

const HeroSection: React.FC<HeroSectionProps> = ({event}) => {
    return (
        <>
            <div className="relative bg-gradient-to-r from-purple-600 to-blue-600 h-screen text-white overflow-hidden">
                <div className="absolute inset-0">
                    <Image
                        width={500} height={500}
                        src={`${event.imageLinks.images[0]}`}
                        alt={event.title}
                        className="object-cover object-center w-full h-full"
                    />
                    <div className="absolute inset-0 bg-black opacity-50" />
                </div>
                <div className="relative z-10 flex flex-col justify-center items-center h-full text-center">
                    <h1 className="text-5xl font-bold leading-tight mb-10">
                        “{event.title}”
                    </h1>
                    <div className="text-justify flex flex-col justify-center items-center">
                        <p className="text-lg font-semibold">
                            Come and join us for {event.subTitle}
                        </p>
                        <p className="text-lg font-semibold ">
                            at {event.museum.name} | {formatDateRange(event.startDate, event.endDate)}
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
};
export default HeroSection;
