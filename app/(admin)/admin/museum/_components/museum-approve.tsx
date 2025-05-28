import Innercard from "@/components/feature/card/inner-card";
import Image from "next/image";
import { FC } from "react";

export const MuseumApprove: FC = () => {
    return (
        <>
            <div className="grid w-full bg-white shadow-600 relative overflow-hidden rounded-md">
                <div className="absolute top-0 left-0 w-full h-full bg-black/30 flex items-center justify-center drop-shadow-600">
                    <h3 className="text-h3 text-white">National Museum of Cambodia</h3>
                </div>
                <Image src={"/banner/national-museum.webp"} className="w-full rounded-md h-62 object-center object-cover" width={1440} height={400} alt="Museum Banner" />
            </div>
            <Innercard>

            </Innercard>
        </>
    );
}
