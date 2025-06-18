import Innercard from "@/components/feature/card/inner-card";
import { SearchTable } from "@/components/feature/input/search-table";
import Pagination from "@/components/feature/lib/pagination";
import { Showing } from "@/components/feature/lib/showing";
import StarRating from "@/components/feature/lib/star-rating";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Profile2User, Send2 } from "iconsax-reactjs";
import Image from "next/image";
import Link from "next/link";
import {auth} from "@/auth";
import {PageProps, PaginationProps} from "@/types/response";
import {apiRequest} from "@/utils/api";
import {ApiResponse} from "@/types/response";
import {SelectCategory} from "@/app/(admin)/museum-owner/visitor/_components/select-category";
import {formatDate} from "@/utils/format";

type ReviewProps = {
    reviewId: string;
    fullName: string;
    profileImageLink: string;
    comment: string;
    rating: number;
    createdAt: string;
    isReviewed: boolean;
};

type ReviewComponentProps = {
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
    const size = resolvedParams?.size || 1;
    const searchQuery = resolvedParams?.search || "";
    const reviewType = resolvedParams?.review || "MOST_RECENTLY";

    console.log("Review Type", reviewType);

    const responseReviews = await apiRequest<ApiResponse<ReviewComponentProps>>(
        `/reviews/${museumId}?search=${searchQuery}&page=${page}&size=${size}&reviewType=${reviewType}`
    );

    const reviews = responseReviews?.payload?.items || null;
    const paging = responseReviews?.payload?.pagination;

    console.log("reviews", reviews);

    // const review = [
    //     {
    //         id: 1,
    //         name: "Thun Mengse",
    //         date: "July 12, 2025",
    //         comment:
    //             "The National Museum of Cambodia houses an incredible collection of Khmer art and artifacts. The building itself is a beautiful example of traditional architecture. The sculptures from Angkor period are particularly impressive. Well worth a visit when in Phnom Penh!",
    //     },
    //     {
    //         id: 2,
    //         name: "Thun Mengse",
    //         date: "July 12, 2025",
    //         comment:
    //             "The National Museum of Cambodia houses an incredible collection of Khmer art and artifacts. The building itself is a beautiful example of traditional architecture. The sculptures from Angkor period are particularly impressive. Well worth a visit when in Phnom Penh!",
    //     },
    //     {
    //         id: 3,
    //         name: "Thun Mengse",
    //         date: "July 12, 2025",
    //         comment:
    //             "The National Museum of Cambodia houses an incredible collection of Khmer art and artifacts. The building itself is a beautiful example of traditional architecture. The sculptures from Angkor period are particularly impressive. Well worth a visit when in Phnom Penh!",
    //     },
    //     {
    //         id: 4,
    //         name: "Thun Mengse",
    //         date: "July 12, 2025",
    //         comment:
    //             "The National Museum of Cambodia houses an incredible collection of Khmer art and artifacts. The building itself is a beautiful example of traditional architecture. The sculptures from Angkor period are particularly impressive. Well worth a visit when in Phnom Penh!",
    //     },
    //     {
    //         id: 5,
    //         name: "Thun Mengse",
    //         date: "July 12, 2025",
    //         comment:
    //             "The National Museum of Cambodia houses an incredible collection of Khmer art and artifacts. The building itself is a beautiful example of traditional architecture. The sculptures from Angkor period are particularly impressive. Well worth a visit when in Phnom Penh!",
    //     },
    //     {
    //         id: 6,
    //         name: "Thun Mengse",
    //         date: "July 12, 2025",
    //         comment:
    //             "The National Museum of Cambodia houses an incredible collection of Khmer art and artifacts. The building itself is a beautiful example of traditional architecture. The sculptures from Angkor period are particularly impressive. Well worth a visit when in Phnom Penh!",
    //     },
    // ];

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
                                        {formatDate(review.createdAt)}
                                    </span>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <StarRating rating={5} />
                            </div>
                        </div>
                        <span className="text-p1 text-grey-700 line-clamp-3 mb-3">
                            {review.comment}
                        </span>
                        <div className="flex justify-between gap-7">
                            <Input placeholder="Reply to the message" />
                            <Button
                                variant="outline"
                                className="border-primary-700 text-primary-700"
                            >
                                <Send2
                                    size={24}
                                    className="fill-primary-700 [&>*]:stroke-white"
                                />
                            </Button>
                        </div>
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
