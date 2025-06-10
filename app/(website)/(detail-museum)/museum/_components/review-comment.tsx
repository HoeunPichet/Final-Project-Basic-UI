import { Comment } from "./comment";
import { ReviewTab } from "./review-tab";

export const ReviewComment: React.FC<{ museumId: string }> = ({ museumId }) => {
    return (
        <div className="grid w-full">
            {/* Sort Section */}
            <ReviewTab content={<Comment museumId={museumId} />} />
        </div>
    );
}
