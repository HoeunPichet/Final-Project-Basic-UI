import React, { FC } from "react";
import Image from "next/image";
import { ArrowLeft2, Heart, Star1 } from "iconsax-reactjs";
import Link from "next/link";
import { BookingPopup } from "../feature/dialog/booking-popup";

export const MuseumHeader: FC = () => {
    return (
        <header className="grid w-full relative mb-20">
            <Image src={"/banner/national-museum.webp"} className="object-cover w-full h-105" width={1440} height={420} alt="Angkor Museum" />
            <div className="absolute top-0 left-0 w-full h-full bg-black/30"></div>
            {/* Back button */}
            <div className="absolute top-5 left-5">
                <Link href={"/"} className="flex items-center gap-1 bg-white rounded-full px-4 py-2">
                    <ArrowLeft2 size={20} className="[&>*]:stroke-primary-700 [&>*]:stroke-2" />
                    <span className="text-s2 text-primary-700">Back to explore</span>
                </Link>
            </div>
            {/* Header Content */}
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
                        <label htmlFor="favorite" className="group cursor-pointer">
                            <input type="checkbox" className="sr-only peer" name="favorite" id="favorite" value={"false"} defaultChecked={false} />
                            <div className="peer-checked:[&>svg]:fill-primary-700 hover:peer-checked:[&>svg]:fill-white flex items-center gap-3 text-btn-md border-2 border-primary-700 bg-white text-primary-700 hover:text-white hover:bg-primary-700 h-12 rounded-sm px-4">
                                <Heart className="group-hover:[&>*]:stroke-white" />
                                Favorite
                            </div>
                        </label>
                       <BookingPopup buttonSize="default" buttonVariant="default" buttonText="Booking Tickets" textClassName="text-btn-md"/>
                    </div>
                </div>
            </section>
        </header>
    );
};
