import React, { FC } from "react";
import Image from "next/image";
import { Heart, Star1 } from "iconsax-reactjs";
import { Button } from "../ui/button";

export const MuseumHeader: FC = () => {
    return (
        <header className="grid w-full relative mb-20">
            <Image src={"/banner/national-museum.webp"} className="object-cover w-full h-105" width={1440} height={420} alt="Angkor Museum" />
            <section className="container pd-screen grid gap-16 absolute left-1/2 -translate-x-1/2 -bottom-13">
                <h2 className="drop-shadow-300 text-h2 text-white">NATIONAL MUSEUM OF CAMBODIA</h2>
                <div className="bg-white px-10 shadow-600 h-26 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-5">
                        <Image src={"/logo.svg"} width={57} height={68} alt="Logo" />
                        <div className="flex items-center gap-1">
                            <Star1 className="fill-yellow [&>*]:stroke-yellow" />
                            <Star1 className="fill-yellow [&>*]:stroke-yellow" />
                            <Star1 className="fill-yellow [&>*]:stroke-yellow" />
                            <Star1 className="fill-yellow [&>*]:stroke-yellow" />
                            <Star1 className="[&>*]:stroke-slate-light-active" />
                        </div>
                        <h6 className="flex gap-1">
                            <span className="text-s2 text-primary-700">4.8</span>
                            <span className="text-p1 text-grey-800">(3225 reviews)</span>
                        </h6>
                    </div>
                    <div className="flex gap-5">
                        <Button variant={"outline"}>
                            <Heart />
                            Favorite
                        </Button>
                        <Button>Book Tickets</Button>
                    </div>
                </div>
            </section>
        </header>
    );
};
