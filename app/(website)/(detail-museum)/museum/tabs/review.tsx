import HeadingTitle from "@/components/feature/label/heading-title";
import { SubmitReview } from "../_components/submit-review";
import { ReviewRating } from "../_components/review-rating";
import { ReviewComment } from "../_components/review-comment";
import { FC } from "react";

export const ReviewTab: FC = () => {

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
                <ReviewComment />
            </div>
        </div>
    );
}
