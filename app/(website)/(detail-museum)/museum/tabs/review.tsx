import HeadingTitle from "@/components/feature/label/heading-title";
import { SubmitReview } from "../_components/submit-review";
import { ReviewRating } from "../_components/review-rating";
import { ReviewComment } from "../_components/review-comment";

type ReviewSort = {
    sort: string;
}

export const ReviewTab: React.FC<ReviewSort> = ({ sort }) => {

    return (
        <div className="grid w-full mt-10 gap-12">
            {/* Title */}
            <HeadingTitle title="Reviews" />

            <div className="grid w-full gap-7">
                {/* Submit Review */}
                <SubmitReview />
                {/* Review Detail */}
                <ReviewRating />
                {/* Review Comment */}
                <ReviewComment sort={sort} />
            </div>
        </div>
    );
}
