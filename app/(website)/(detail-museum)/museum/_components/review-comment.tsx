import { PageProps } from "@/types/response";
import { Comment } from "./comment";
import { ReviewTab } from "./review-tab";
import { Suspense } from "react";
import { CommentSkeleton } from "./comment-skeleton";
import { MuseumDetailProps } from "@/types/museum";

type ReviewCommentProps = PageProps & {
    museumId: string;
    payload: MuseumDetailProps | null
};

export const ReviewComment: React.FC<ReviewCommentProps> = async ({ searchParams, museumId, payload }) => {
    const resolveSearchParams = await searchParams;
    const suspenseKey = `${resolveSearchParams?.type || 'recent'}-${resolveSearchParams?.page || '1'}}`;

    return (
        <div className="grid w-full">
            {/* Sort Section */}
            <ReviewTab content={(
                <Suspense key={suspenseKey} fallback={<CommentSkeleton />}>
                    <Comment searchParams={searchParams} museumId={museumId} payload={payload} />
                </Suspense>
            )} />
        </div>
    );
}
