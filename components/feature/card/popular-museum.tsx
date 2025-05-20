import { Button } from "@/components/ui/button";
import { Call, Location, Star1 } from "iconsax-reactjs";
import Image from "next/image";
import Link from "next/link";

type PopularMuseumProps = {
    first?: boolean;
}

export const PopularMuseum: React.FunctionComponent<PopularMuseumProps> = ({ first = true }) => {
    return (
        <div className={`relative flex overflow-hidden border border-white bg-primary-700 py-6 ${first ? "rounded-ss-md rounded-es-md" : "rounded-ee-md rounded-se-md "}`}>
            <div className={`basis-2/3 flex gap-5 pl-6 pr- ${first ? "" : "order-last"}`}>
                <Image src="/card/national-museum.jpg" className="rounded-sm w-[133px] h-[189px] shrink-0 object-cover" width={133} height={189} alt="National Museum of Cambodia" />
                <div className="flex flex-col gap-4 text-white">
                    <div className="flex items-center gap-2.5">
                        <div className="flex gap-1">
                            <Star1 size={15} color="#FFDE26" className="fill-[#FFDE26]" />
                            <Star1 size={15} color="#FFDE26" className="fill-[#FFDE26]" />
                            <Star1 size={15} color="#FFDE26" className="fill-[#FFDE26]" />
                            <Star1 size={15} color="#FFDE26" className="fill-[#FFDE26]" />
                            <Star1 size={15} color="#FFFFFF" />
                        </div>
                        <p className="text-p1">(3245 reviews)</p>
                    </div>
                    <h4 className="text-p4 line-clamp-2">NATIONAL MUSEUM OF CAMBODIA</h4>
                    <p className="text-p5 line-clamp-5">The museum houses one of the world's largest collections of Khmer art, including sculptural, Khmer ceramics, bronzes, and ethnographic objects.</p>
                    <nav className="flex gap-5">
                        <Link href={"#"}>
                            <Button variant={"outlineWhite"} size={"sm"}>
                                <span className="text-p3 px-5">Explore</span>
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
            <div className={`relative w-1/3 px-6 text-white border-dashed border-white grid content-start gap-10 ${first ? "border-l" : "border-r"}`}>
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
                {first ? (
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
            </div>
            {first ? (
                <>
                    <div className="absolute right-1/3 translate-x-6 -top-6 bg-white rounded-full w-12 h-12"></div>
                    <div className="absolute right-1/3 translate-x-6 -bottom-6 bg-white rounded-full w-12 h-12"></div>
                    <div className="absolute right-0 translate-x-6 -top-6 bg-white rounded-full w-12 h-12"></div>
                    <div className="absolute right-0 translate-x-6 -bottom-6 bg-white rounded-full w-12 h-12"></div>
                </>
            ) : (
                <>
                    <div className="absolute left-1/3 -translate-x-6 -top-6 bg-white rounded-full w-12 h-12"></div>
                    <div className="absolute left-1/3 -translate-x-6 -bottom-6 bg-white rounded-full w-12 h-12"></div>
                    <div className="absolute left-0 -translate-x-6 -top-6 bg-white rounded-full w-12 h-12"></div>
                    <div className="absolute left-0 -translate-x-6 -bottom-6 bg-white rounded-full w-12 h-12"></div>
                </>
            )}
        </div>
    );
}
