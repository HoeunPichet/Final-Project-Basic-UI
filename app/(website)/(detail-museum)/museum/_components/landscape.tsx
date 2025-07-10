import { EmptyData } from "@/components/feature/fallback/empty-data";
import { SmartImage } from "@/components/feature/fallback/smart-image";
import HeadingTitle from "@/components/feature/label/heading-title";
import { MuseumDetailProps } from "@/types/museum";
import { Image as ImageIcon } from "iconsax-reactjs";

export const Landscape: React.FC<{ payload: MuseumDetailProps | null }> = ({ payload }) => {
    const landscape = payload?.landscapeLink?.images || [];

    return (
        <section className="grid gap-4">
            <div className="relative z-20">
                <HeadingTitle title="MUSEUM LANDSCAPE" className="text-center" />
            </div>
            <div className="w-full relative">
                <div className="absolute z-10 -top-8 sm:-top-10 lg:-top-12 left-1/2 -translate-x-1/2 bg-white w-[105%] h-16 sm:h-20 lg:h-24 rounded-[35%_35%_40%_40%] sm:rounded-[35%_35%_50%_50%]"></div>
                <div className="absolute z-10 -bottom-8 sm:-bottom-10 lg:-bottom-12 left-1/2 -translate-x-1/2 bg-white w-[105%] h-16 sm:h-20 lg:h-24 rounded-[50%_50%_40%_40%] sm:rounded-[50%_50%_35%_35%] mb-2"></div>
                <div className="overflow-auto hidden-scroll snap-x touch-pan-x flex justify-center-safe w-full gap-4 sm:gap-6 lg:gap-8">
                    {landscape && landscape.map((item, idx) => (
                        <div key={idx} className="basis-full min-[400px]:basis-[calc(50%_-1rem)] sm:basis-[calc(33.333%_-1.5rem)] lg:basis-[calc(25%_-2rem)] shrink-0 h-64 md:h-80 lg:h-86 snap-start">
                            <SmartImage
                                src={item}
                                className="!bg-grey-50 w-full h-full object-cover"
                                width={340}
                                height={350}
                                alt="Landscape"
                            />
                        </div>
                    ))}

                    {landscape.length == 0 && (
                        <EmptyData
                            title="No landscapes found"
                            description=""
                            icon={<ImageIcon size={40} className="[&>*]:stroke-grey-800" />}
                        />
                    )}
                </div>
            </div>
        </section>
    );
}
