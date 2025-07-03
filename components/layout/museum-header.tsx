import React from "react";
import { ArrowLeft2 } from "iconsax-reactjs";
import Link from "next/link";
import { MuseumDetailProps } from "@/types/museum";
import StarRating from "../feature/lib/star-rating";
import { SmartImage } from "../feature/fallback/smart-image";
import Favorite from "../feature/button/favorite";
import { BookingPopup } from "../feature/dialog/booking-server";
import { apiRequest } from "@/utils/api";
import { ApiResponse } from "@/types/response";
import { TicketInfoProps } from "@/types/ticket";

export const MuseumHeader: React.FC<{ visitorId: string | null, payload: MuseumDetailProps | null }> = async ({ visitorId, payload }) => {
    const response = await apiRequest<ApiResponse<TicketInfoProps>>(`/tickets/${payload?.museumId}`);
    const ticket = response?.payload || null;
    const museumId = payload?.museumId || "";

    return (
        <header className="grid w-full relative mb-16 sm:mb-20">
            <div className="w-full h-48 sm:h-64 md:h-80 lg:h-96 xl:h-105">
                <SmartImage src={payload?.bannerLink || ""} fallbackSrc={`https://placehold.co/1500x300/f3f3f3/a1a1a1?text=${payload?.name || ""}`} className="object-cover w-full h-full" width={1440} height={420} alt={payload?.name || ""} />
            </div>
            <div className="absolute top-0 left-0 w-full h-full bg-black/30"></div>
            {/* Back button */}
            <div className="absolute top-3 left-3 sm:top-5 sm:left-5">
                <Link href={"/"} className="flex items-center gap-1 bg-white rounded-full px-3 py-2 sm:px-4 sm:py-2">
                    <ArrowLeft2 size={20} className="[&>*]:stroke-primary-700 [&>*]:stroke-2" />
                    <span className="text-s2 text-primary-700 hidden sm:inline">Back to explore</span>
                </Link>
            </div>
            {/* Header Content */}
            <section className="container pd-screen grid gap-8 sm:gap-12 absolute left-1/2 -translate-x-1/2 -bottom-8 sm:-bottom-10 lg:-bottom-13">
                <h2 className="drop-shadow-300 sm:text-h6 text-h2  text-white text-center sm:text-left">{payload?.name || ""}</h2>
                <div className="bg-white border-t-4 border-primary-700 px-4 sm:px-6 md:px-8 lg:px-10 shadow-600 h-auto sm:h-26 rounded-xl flex flex-col sm:flex-row items-center sm:items-center justify-between py-4 sm:py-0">
                    <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5 w-full sm:w-auto">
                        <div className="h-16 w-16">
                            <SmartImage src={payload?.logoLink || ""} className="!bg-grey-50 w-full h-full object-cover rounded-md" width={57} height={68} alt={payload?.name || ""} />
                        </div>
                        <div className="flex flex-col sm:flex-row items-center md:gap-2 lg:gap-5 sm:gap-1">
                            <div className="flex items-center gap-1">
                                <StarRating rating={payload?.review?.averageRating || 0} />
                            </div>
                            <h6 className="flex items-center gap-1 text-center sm:text-left">
                                <span className="text-s2 text-primary-700">{payload?.review?.averageRating || 0}</span>
                                <span className="text-p1 text-grey-800 shrink-0">({payload?.review?.totalReviews || 0} {(payload?.review?.totalReviews && payload?.review?.totalReviews > 1) ? "reviews" : "review"})</span>
                            </h6>
                        </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 w-full sm:w-auto mt-4 sm:mt-0">
                        {visitorId &&
                            <Favorite id={museumId} isFavorite={payload?.isFavorite || false} visitorId={visitorId} isButton={true} />
                        }
                        <BookingPopup buttonSize="default" buttonVariant="default" buttonText="Booking Tickets" textClassName="text-btn-md rounded-sm" museumId={museumId} Foreigner={String(ticket?.foreignPrice || 0)} Local={String(ticket?.localPrice || 0)} />
                    </div>
                </div>
            </section>
        </header>
    );
};
