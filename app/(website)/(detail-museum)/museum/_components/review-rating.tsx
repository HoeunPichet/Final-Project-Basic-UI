import StarRating from "@/components/feature/lib/star-rating";
import { ApiResponse } from "@/types/response";
import { ReviewStatsProps } from "@/types/review";
import { apiRequest } from "@/utils/api";
import { formatRiel } from "@/utils/format";

export const ReviewRating: React.FC<{ museumId: string }> = async ({ museumId }) => {
    const response = await apiRequest<ApiResponse<ReviewStatsProps>>(`/reviews/${museumId}/statistics`);
    const reviews = response?.payload || null;

    return (
        <section className="grid grid-cols-1 lg:grid-cols-8 w-full shadow-600 rounded-md py-6 sm:py-8 px-4 sm:px-6 md:px-10 gap-4 sm:gap-6 md:gap-7">
            {/* Total Rating */}
            <div className="lg:col-span-3 lg:border-r-2 lg:border-grey-800 flex flex-col items-center justify-center gap-2 pb-4 lg:pb-0 border-b-2 lg:border-b-0 border-grey-800">
                <h1 className="text-h1 text-grey-900">{reviews?.averageRating?.toFixed(1) || 0}</h1>
                <div className="flex gap-1">
                    <StarRating rating={reviews?.averageRating || 0} />
                </div>
                <p className="text-p1 text-grey-700">Based on {formatRiel(reviews?.totalReviews || 0)} reviews</p>
            </div>

            {/* Star Rating Progress */}
            <ul className="lg:col-span-5 grid w-full gap-3 sm:gap-4 md:gap-5 pt-4 lg:pt-0">
                <li className="flex gap-2 sm:gap-3 md:gap-5 w-full justify-center items-center">
                    <p className="text-p1 text-grey-900 w-12 sm:w-14">5 Stars</p>
                    <div className="flex-1 sm:basis-2/3 h-2 sm:h-3 rounded-full bg-grey-100 relative">
                        <div className="absolute top-0 left-0 h-full bg-yellow rounded-full" style={{ width: (reviews?.fiveStarPercentage || 0) + "%" }}></div>
                    </div>
                    <span className="text-p1 text-grey-900 w-8 sm:w-14 text-right">{reviews?.fiveStarPercentage || 0}%</span>
                </li>
                <li className="flex gap-2 sm:gap-3 md:gap-5 w-full justify-center items-center">
                    <p className="text-p1 text-grey-900 w-12 sm:w-14">4 Stars</p>
                    <div className="flex-1 sm:basis-2/3 h-2 sm:h-3 rounded-full bg-grey-100 relative">
                        <div className="h-full w-[20%] bg-yellow rounded-full" style={{ width: (reviews?.fourStarPercentage || 0) + "%" }}></div>
                    </div>
                    <span className="text-p1 text-grey-900 w-8 sm:w-14 text-right">{reviews?.fourStarPercentage || 0}%</span>
                </li>
                <li className="flex gap-2 sm:gap-3 md:gap-5 w-full justify-center items-center">
                    <p className="text-p1 text-grey-900 w-12 sm:w-14">3 Stars</p>
                    <div className="flex-1 sm:basis-2/3 h-2 sm:h-3 rounded-full bg-grey-100 relative">
                        <div className="h-full w-[10%] bg-yellow rounded-full" style={{ width: (reviews?.threeStarPercentage || 0) + "%" }}></div>
                    </div>
                    <span className="text-p1 text-grey-900 w-8 sm:w-14 text-right">{reviews?.threeStarPercentage || 0}%</span>
                </li>
                <li className="flex gap-2 sm:gap-3 md:gap-5 w-full justify-center items-center">
                    <p className="text-p1 text-grey-900 w-12 sm:w-14">2 Stars</p>
                    <div className="flex-1 sm:basis-2/3 h-2 sm:h-3 rounded-full bg-grey-100 relative">
                        <div className="h-full w-[3%] bg-yellow rounded-full" style={{ width: (reviews?.twoStarPercentage || 0) + "%" }}></div>
                    </div>
                    <span className="text-p1 text-grey-900 w-8 sm:w-14 text-right">{reviews?.twoStarPercentage || 0}%</span>
                </li>
                <li className="flex gap-2 sm:gap-3 md:gap-5 w-full justify-center items-center">
                    <p className="text-p1 text-grey-900 w-12 sm:w-14">1 Star</p>
                    <div className="flex-1 sm:basis-2/3 h-2 sm:h-3 rounded-full bg-grey-100 relative">
                        <div className="h-full w-[2%] bg-yellow rounded-full" style={{ width: (reviews?.oneStarPercentage || 0) + "%" }}></div>
                    </div>
                    <span className="text-p1 text-grey-900 w-8 sm:w-14 text-right">{reviews?.oneStarPercentage || 0}%</span>
                </li>
            </ul>
        </section>
    );
}
