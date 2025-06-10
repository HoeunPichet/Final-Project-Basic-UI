import HeadingTitle from "@/components/feature/label/heading-title";
import { SubmitReview } from "../_components/submit-review";
import { ReviewRating } from "../_components/review-rating";
import { ReviewComment } from "../_components/review-comment";

export const ReviewTab: React.FC<{ museumId: string }> = async ({ museumId }) => {

    return (
        <div className="grid w-full mt-10 gap-12">
            {/* Title */}
            <HeadingTitle title="Reviews" />

            <div className="grid w-full gap-7">
                {/* Submit Review */}
                <SubmitReview />
                {/* Review Detail */}
                <ReviewRating museumId={museumId} />
                {/* Review Comment */}
                <ReviewComment museumId={museumId} />
            </div>
        </div>
    );
}
