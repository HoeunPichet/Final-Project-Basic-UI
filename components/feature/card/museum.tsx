import Favorite from "../button/favorite";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SmartImage } from "../fallback/smart-image";
import StarRating from "../lib/star-rating";

type MuseumProps = {
    museumId: number;
    name: string;
    description: string;
    logoLink: string;
    museumCategory: {
        museumCategoryId?: string;
        name?: string;
    };
    isFavorite?: boolean;
    review?: {
        averageRating?: number;
    };
}

type MuseumComponentProps = {
    items: MuseumProps[];
};

export const Museum: React.FC<MuseumComponentProps> = ({ items }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 w-full gap-4 sm:gap-6 lg:gap-7 xl:gap-10">
            {items && items.map(item => (
                <div key={item?.museumId} className="overflow-hidden rounded-md relative bg-white shadow-400 hover:shadow-500 transition-shadow duration-200">
                    <div className="h-40 sm:h-48 lg:h-52">
                        <SmartImage src={item?.logoLink} className="w-full h-full object-cover" width={400} height={200} alt={item?.name} />
                    </div>
                    <div className="absolute right-2 sm:right-3 top-2 sm:top-3">
                        <Favorite id={item?.museumId} isFavorite={item?.isFavorite || false} />
                    </div>
                    <div className="flex flex-col gap-2 sm:gap-3 p-3 sm:p-4 lg:p-5">
                        <h6 className="text-sm sm:text-base lg:text-lg font-semibold line-clamp-1 pr-12">{item?.name}</h6>
                        <div className="rounded-full bg-primary-700 h-1 w-12 sm:w-16"></div>
                        <p className="text-xs sm:text-sm text-grey-800 line-clamp-2 leading-relaxed">{item?.description}</p>
                        <div className="flex items-center justify-between gap-2 sm:gap-3 mt-2">
                            <span className="text-xs sm:text-sm text-grey-900 px-2 sm:px-3 py-1 rounded-full bg-grey-50 whitespace-nowrap">{item?.museumCategory?.name}</span>
                            <div className="flex gap-1 sm:gap-1.5">
                                <StarRating rating={item?.review?.averageRating} />
                            </div>
                        </div>
                        <div className="mt-2 sm:mt-3 flex justify-end">
                            <Link href={`/museum/${item?.museumId}`}>
                                <Button size={"sm"} className="text-xs sm:text-sm px-3 sm:px-4 py-2">Read more</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
