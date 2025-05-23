import { Button } from "@/components/ui/button";
import { Call, Location, Star1 } from "iconsax-reactjs";
import Image from "next/image";
import Link from "next/link";
import { FC } from "react";

type PopularMuseumProps = {
    id: number;
    name: string;
    description: string;
    image: string;
    address: string;
    phone: string;
    rating: number;
    review: number;
};

const popularMuseums: PopularMuseumProps[] = [
    {
        id: 1,
        name: "NATIONAL MUSEUM OF CAMBODIA",
        description: "The museum houses one of the world's largest collections of Khmer art, including sculptural, Khmer ceramics, bronzes, and ethnographic objects.",
        image: "/card/national-museum.jpg",
        address: "Phnom Penh, Cambodia",
        phone: "+855 (0)23 211 753",
        rating: 4.5,
        review: 3245
    },
    {
        id: 2,
        name: "NATIONAL MUSEUM OF CAMBODIA",
        description: "The museum houses one of the world's largest collections of Khmer art, including sculptural, Khmer ceramics, bronzes, and ethnographic objects.",
        image: "/card/national-museum.jpg",
        address: "Phnom Penh, Cambodia",
        phone: "+855 (0)23 211 753",
        rating: 4.5,
        review: 545
    },
    {
        id: 3,
        name: "NATIONAL MUSEUM OF CAMBODIA",
        description: "The museum houses one of the world's largest collections of Khmer art, including sculptural, Khmer ceramics, bronzes, and ethnographic objects.",
        image: "/card/national-museum.jpg",
        address: "Phnom Penh, Cambodia",
        phone: "+855 (0)23 211 753",
        rating: 4.8,
        review: 1245
    },
    {
        id: 4,
        name: "NATIONAL MUSEUM OF CAMBODIA",
        description: "The museum houses one of the world's largest collections of Khmer art, including sculptural, Khmer ceramics, bronzes, and ethnographic objects.",
        image: "/card/national-museum.jpg",
        address: "Phnom Penh, Cambodia",
        phone: "+855 (0)23 211 753",
        rating: 3.5,
        review: 345
    },
];

export const PopularMuseum: FC = () => {
    const lborder: string = "border-l-0 sm:border-l lg:border-l-0 xl:border-l border-t sm:border-t-0 lg:border-t xl:border-t-0";
    const rborder: string = "border-r-0 sm:border-r lg:border-r-0 xl:border-r border-t sm:border-t-0 lg:border-t xl:border-t-0";


    return (
        <>
            {popularMuseums && popularMuseums.map((museum, idx) => {
                const isLeft = idx % 2 == 0;
                const border: string = isLeft ? lborder : rborder;

                return (
                    <div key={museum.id} className={`relative flex flex-col sm:flex-row lg:flex-col xl:flex-row bg-primary-700 rounded-md py-6`}>
                        <div className={`basis-2/3 flex flex-col sm:flex-row gap-5 pb-5 sm:pb-0 lg:pb-5 xl:pb-0 pl-6 ${isLeft ? "" : "sm:order-last lg:order-first xl:order-last"}`}>
                            <div className="w-full flex pr-5 sm:pr-0">
                                <Image src="/card/national-museum.jpg" className="rounded-sm w-full sm:w-[8.25rem] h-56 sm:h-[11.75rem] shrink-0 object-cover" width={133} height={189} alt="National Museum of Cambodia" />
                            </div>
                            <div className="flex flex-col gap-4 text-white pr-3">
                                <div className="flex items-center gap-2.5">
                                    <div className="flex gap-1">
                                        <Star1 className="fill-yellow [&>*]:stroke-yellow" />
                                        <Star1 className="fill-yellow [&>*]:stroke-yellow" />
                                        <Star1 className="fill-yellow [&>*]:stroke-yellow" />
                                        <Star1 className="fill-yellow [&>*]:stroke-yellow" />
                                        <Star1 size={15} color="#FFFFFF" />
                                    </div>
                                    <p className="text-p1">(3245 reviews)</p>
                                </div>
                                <h4 className="text-p4 line-clamp-2">NATIONAL MUSEUM OF CAMBODIA</h4>
                                <p className="text-p5 line-clamp-5">The museum houses one of the world&apos;s largest collections of Khmer art, including sculptural, Khmer ceramics, bronzes, and ethnographic objects.</p>
                                <nav className="flex gap-5">
                                    <Link href={"#"}>
                                        <Button variant={"outlineWhite"} size={"sm"}>
                                            <span className="text-p3 px-3">Explore</span>
                                        </Button>
                                    </Link>
                                    <Link href={"#"}>
                                        <Button variant={"white"} size={"sm"}>
                                            <span className="text-p3">Book now</span>
                                        </Button>
                                    </Link>
                                </nav>
                            </div>
                        </div>
                        <div className={`relative basis-1/3 px-6 pt-5 sm:pt-0 lg:pt-5 xl:pt-0 text-white border-dashed border-white grid content-start gap-3 sm:gap-10 lg:gap-3 xl:gap-10 ${border}`}>
                            <h5 className="text-p1 text-center">Information</h5>
                            <div className="flex flex-col gap-1">
                                <div className="flex items-center gap-2">
                                    <Location size={15} />
                                    <p className="text-p5">Phnom Penh, Cambodia</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Call size={15} />
                                    <p className="text-p5">+855 (0)23 211 753</p>
                                </div>
                            </div>
                            {isLeft ? (
                                <>
                                    <Image src="/card/white-romdol.svg" className="absolute bottom-0 left-4" width={40} height={40} alt="Romdol" />
                                    <Image src="/card/white-romdol.svg" className="absolute -top-2 right-0" width={40} height={40} alt="Romdol" />
                                </>
                            ) : (
                                <>
                                    <Image src="/card/white-romdol.svg" className="absolute bottom-0 right-4" width={40} height={40} alt="Romdol" />
                                    <Image src="/card/white-romdol.svg" className="absolute -top-2 left-0" width={40} height={40} alt="Romdol" />
                                </>
                            )}
                            <div className="absolute -left-6 -top-6 sm:-top-12 lg:-top-6 xl:-top-12 bg-white rounded-full w-12 h-12"></div>
                            <div className="absolute -left-6 -bottom-12 bg-white rounded-full w-12 h-12"></div>
                            <div className="absolute -right-6 -top-6 sm:-top-12 lg:-top-6 xl:-top-12 bg-white rounded-full w-12 h-12"></div>
                            <div className="absolute -right-6 -bottom-12 bg-white rounded-full w-12 h-12"></div>
                        </div>
                    </div>
                )
            })}
        </>
    );
}
