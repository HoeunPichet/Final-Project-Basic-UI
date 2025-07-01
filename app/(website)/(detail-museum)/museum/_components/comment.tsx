import { EmptyData } from "@/components/feature/fallback/empty-data";
import { SmartImage } from "@/components/feature/fallback/smart-image";
import Pagination from "@/components/feature/lib/pagination";
import StarRating from "@/components/feature/lib/star-rating";
import { MuseumDetailProps } from "@/types/museum";
import { ApiResponse, PageProps, PaginationProps } from "@/types/response";
import { ReviewCommentProps } from "@/types/review";
import { apiRequest } from "@/utils/api";
import { formatDate } from "@/utils/format";
import { MessageSearch } from "iconsax-reactjs";

type ReviewParamProps = PageProps & {
    museumId: string;
    payload: MuseumDetailProps | null
};

type CommentResponseProps = {
    items: ReviewCommentProps[],
    pagination: PaginationProps
}

export const Comment: React.FC<ReviewParamProps> = async ({ searchParams, museumId, payload }) => {
    const resolveSearchParams = await searchParams;
    const reviewType = (resolveSearchParams?.type as string) || "recent";
    const page = (resolveSearchParams?.page as string) || "1";
    const type = reviewType == "low" ? "LOWEST_RATE" : (reviewType == "high" ? "HIGHEST_RATE" : "MOST_RECENTLY")

    const response = await apiRequest<ApiResponse<CommentResponseProps>>(`/reviews/${museumId}?reviewType=${type}&page=${page}&size=10`);
    const reviews = response?.payload?.items || [];
    const paging = response?.payload?.pagination;

    return (
        <>
            <section className="grid mb-8 sm:mb-10 md:mb-12">
                {reviews.map(item => {
                    return (
                        <div key={item.reviewId} className="flex flex-col w-full gap-4 sm:gap-6 md:gap-7 py-6 sm:py-8 border-b border-grey-300">
                            <div className="flex flex-col sm:flex-row w-full justify-between items-start sm:items-center gap-3 sm:gap-5">
                                <div className="flex items-center gap-2 sm:gap-3">
                                    <SmartImage
                                        src={item?.profileImageLink || ""}
                                        fallbackSrc="/profile/default.jpg"
                                        className="object-cover border w-10 h-10 sm:w-12 sm:h-12 md:w-13 md:h-13 rounded-full"
                                        width={50}
                                        height={50}
                                        alt={item?.fullName || ""}
                                    />
                                    <div className="flex flex-col">
                                        <h5 className="text-h5 text-grey-900 truncate">{item?.fullName || ""}</h5>
                                        <p className="text-p1 text-grey-900 truncate">{(item.updatedAt ? formatDate(item.updatedAt) : formatDate(item.createdAt || "")) || ""}</p>
                                    </div>
                                </div>
                                <div className="flex gap-1 sm:gap-1.5 self-start sm:self-center">
                                    <StarRating rating={item?.rating || 0} />
                                </div>
                            </div>
                            <div className="grid w-full gap-3">
                                <p className="text-p1 text-grey-800">{item?.comment || ""}</p>
                                {item?.reply && (
                                    <div className="flex gap-3 w-full">
                                        <div className="w-8 h-8 shrink-0">
                                            <SmartImage src={payload?.logoLink || ""} className="w-full h-full object-cover rounded-full border" width={24} height={24} alt={payload?.name || ""} />
                                        </div>
                                        <div className="grow-1 bg-grey-50/80 rounded-xl flex flex-col gap-2 px-5 py-3">
                                            <div className="flex items-center gap-3 w-full">
                                                <div className="flex items-center gap-3">
                                                    <span className="text-s2 text-primary-700 whitespace-nowrap">{payload?.name || "N/A"}</span>
                                                    <span className="px-3 py-1 text-xs text-primary-700 font-bold bg-primary-50 rounded-full">Museum owner</span>
                                                </div>
                                            </div>
                                            <p className="text-p1 text-grey-800">{item.reply}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )
                })}
            </section>

            {!reviews || reviews.length == 0 &&
                <EmptyData title="No reviews found" description="" icon={<MessageSearch size={40} className="[&>*]:stroke-grey-800" />} />
            }

            {reviews && reviews.length > 0 &&
                // Pagination
                <div className="grid justify-center">
                    <Pagination paging={paging} scroll={false} />
                </div >
            }
        </>
    );
}
