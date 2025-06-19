import Innercard from "@/components/feature/card/inner-card";
import { SearchTable } from "@/components/feature/input/search-table";
import Pagination from "@/components/feature/lib/pagination";
import { Showing } from "@/components/feature/lib/showing";
import StarRating from "@/components/feature/lib/star-rating";
import { Profile2User } from "iconsax-reactjs";
import Image from "next/image";
import Link from "next/link";
import {auth} from "@/auth";
import {PageProps, PaginationProps} from "@/types/response";
import {apiRequest} from "@/utils/api";
import {ApiResponse} from "@/types/response";
import {SelectCategory} from "@/app/(admin)/museum-owner/visitor/_components/select-category";
import {format} from "date-fns";
import {ReplyInput} from "@/app/(admin)/museum-owner/visitor/_components/reply-input";

type ReviewProps = {
    reviewId: string;
    fullName: string;
    profileImageLink: string;
    comment: string;
    reply: string;
    rating: number;
    createdAt: string;
    isReviewed: boolean;
};

export type ReviewComponentProps = {
    items: ReviewProps[];
    pagination: PaginationProps;
};

export const VisitorEngagement: React.FC<PageProps> = async ({ searchParams }) =>{

    const session = await auth();
    // console.log("Session data:", session);
    // console.log("museumId:", session?.user?.museumId);

    const museumId = session?.user?.museumId;
    const fallbackImage = "/images/placeholder.svg";

    const resolvedParams = await searchParams;
    const page = resolvedParams?.page || 1;
    const size = resolvedParams?.size || 10;
    const searchQuery = resolvedParams?.search || "";
    const reviewType = resolvedParams?.review || "MOST_RECENTLY";

    const responseReviews = await apiRequest<ApiResponse<ReviewComponentProps>>(
        `/reviews/${museumId}?search=${searchQuery}&page=${page}&size=${size}&reviewType=${reviewType}`
    );

    const reviews = responseReviews?.payload?.items || null;
    const paging = responseReviews?.payload?.pagination;

    return (
        <>
            <div className="flex items-center justify-between w-full gap-5 mb-7">
                <div className="flex gap-2 items-center">
                    <Profile2User size={24} className="[&>*]:stroke-primary-700" />
                    <h4 className="text-s1 text-grey-900">Visitor</h4>
                </div>
                <div className="flex gap-6 items-center">
                    <Link href="">
                        <SelectCategory />
                    </Link>
                    <SearchTable />
                </div>
            </div>
            <div className="grid grid-cols-2 gap-7 mb-7">
                {reviews?.map((review) => (
                    <Innercard key={review.reviewId}>
                        <div className="flex justify-between mb-3">
                            <div className="inline-flex h-full items-center gap-2">
                                <Image
                                    src={review.profileImageLink || fallbackImage}
                                    className="w-11 h-11 rounded-full object-cover"
                                    width={25}
                                    height={25}
                                    alt={`${review.fullName}'s profile`}
                                />
                                <div className="flex flex-col">
                                    <span className="text-h6">
                                        {review.fullName}
                                    </span>
                                    <span className="text-p1 text-grey-700">
                                        {format(new Date(review.createdAt), "MMMM d, yyyy")}
                                    </span>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <StarRating rating={review.rating} />
                            </div>
                        </div>
                        <span className="text-p1 text-grey-700 line-clamp-3 mb-3">
                            {review.comment}
                        </span>

                        <ReplyInput reviewId={review.reviewId} reply={review?.reply} />

                    </Innercard>
                ))}
            </div>
            <div className="flex w-full justify-between items-center gap-5 pt-5 border-t border-grey-100">
                <Pagination paging={paging} />
                <Showing />
            </div>
        </>
    );
}
