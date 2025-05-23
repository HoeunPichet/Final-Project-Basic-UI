import Image from "next/image";
import Favorite from "../button/favorite";
import { Star1 } from "iconsax-reactjs";
import Link from "next/link";
import { Button } from "@/components/ui/button";

type MuseumProps = {
    id: number;
    name: string;
    description: string;
    image: string;
    categoryName: string;
    isFavorite: boolean;
    rating: number;
}

type MuseumComponentProps = {
    items: MuseumProps[];
};

const Museum: React.FC<MuseumComponentProps> = ({ items }) => {

    return (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 w-full gap-7 xl:gap-10">
            {items && items.map(item => (
                <div key={item.id} className="overflow-hidden rounded-md relative bg-white shadow-400">
                    <Image src={item.image} className="w-full h-52 object-cover" width={400} height={200} alt={item.name} />
                    <div className="absolute right-3 top-3">
                        <Favorite id={item.id} isFavorite={item.isFavorite} />
                    </div>
                    <div className="flex flex-col gap-2 p-5">
                        <h6 className="text-h6 line-clamp-1 pr-12">{item.name}</h6>
                        <div className="rounded-full bg-primary-700 h-1 w-16"></div>
                        <p className="text-p1 text-grey-800 line-clamp-2">{item.description}</p>
                        <div className="flex items-center justify-between gap-3">
                            <span className="text-p4 text-grey-900 px-3 py-1 rounded-full bg-grey-50">{item.categoryName}</span>
                            <div className="flex gap-1.5">
                                <Star1 className="fill-yellow [&>*]:stroke-yellow" />
                                <Star1 className="fill-yellow [&>*]:stroke-yellow" />
                                <Star1 className="fill-yellow [&>*]:stroke-yellow" />
                                <Star1 className="fill-yellow [&>*]:stroke-yellow" />
                                <Star1 className="fill-yellow [&>*]:stroke-yellow" />
                            </div>
                        </div>
                        <div className="mt-2 flex justify-end">
                            <Link href={`/museum/${item.id}`}>
                                <Button size={"md"}>Read more</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default Museum;
