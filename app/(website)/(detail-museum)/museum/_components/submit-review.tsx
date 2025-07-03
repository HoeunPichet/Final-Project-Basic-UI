"use client"

import { reviewMuseum, updateReview } from "@/action/review/review-action";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ReviewCommentProps } from "@/types/review";
import { Star1 } from "iconsax-reactjs";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export const SubmitReview: React.FC<{ visitorId: string | null, payload: ReviewCommentProps | null }> = ({ visitorId, payload }) => {
    const { "museum-id": museumId } = useParams();
    const router = useRouter();
    const reviewId = payload?.reviewId || "";

    const [rating, setRating] = useState<number>(payload?.rating || 0); // 0 to 5
    const [comment, setComment] = useState<string>(payload?.comment || "");
    const [isLoading, setLoading] = useState<boolean>(false);
    const [isEditing, setIsEditing] = useState<boolean>(!payload); // If no payload, start in editing mode

    // Store original values for cancel functionality
    const [originalRating] = useState<number>(payload?.rating || 0);
    const [originalComment] = useState<string>(payload?.comment || "");

    const handleStarClick = (index: number) => {
        if (isEditing) {
            setRating(index + 1); // Since index starts at 0, +1 gives 1-5
        }
    };

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleCancel = () => {
        setIsEditing(false);
        // Reset to original values
        setRating(originalRating);
        setComment(originalComment);
    };

    const submitReview = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Validate form
        if (rating === 0 || !comment.trim()) return;
        if (!visitorId) {
            toast.error("Please login first.");
            setLoading(false);
            return;
        }

        if (payload) {
            // Update review data
            const reviewData = {
                reviewId,
                rating,
                comment: comment.trim(),
            };

            const response = await updateReview(reviewData);

            if (response?.status === 400 || response?.status === 500) {
                toast.error("Updating review failed!");
            } else {
                toast.success("Updating review successfully!");
                setIsEditing(false); // Exit edit mode after successful update
                router.refresh();
            }
        } else {
            // Create review data
            const reviewData = {
                museumId,
                rating,
                comment: comment.trim(),
            };

            const response = await reviewMuseum(reviewData);

            if (response?.status === 400 || response?.status === 500) {
                toast.error("Submitting review failed!");
            } else {
                toast.success("Submitting review successfully!");
                router.refresh();
            }
        }
        setLoading(false);
    }

    // Check if form is valid
    const isFormValid = rating > 0 && comment.trim().length >= 10 && comment.trim().length <= 1000;

    return (
        <form onSubmit={submitReview} className="grid w-full shadow-600 rounded-md p-4 sm:p-6 md:p-10 gap-4 sm:gap-6 md:gap-7">
            <h5 className="text-left text-h5 text-grey-900">
                {payload ? (isEditing ? "Edit Your Review" : "Your Review") : "Write Your Review"}
            </h5>

            <div className="grid gap-2">
                <Label>Your Rating</Label>
                <div className="flex gap-1 sm:gap-1.5">
                    {[...Array(5)].map((_, i) => (
                        <button
                            key={i}
                            type="button"
                            onClick={() => handleStarClick(i)}
                            className={`focus:outline-none ${isEditing ? 'cursor-pointer' : 'cursor-default'}`}
                            disabled={!isEditing}
                        >
                            <Star1
                                size={30}
                                className={
                                    i < rating
                                        ? "fill-yellow [&>*]:stroke-yellow"
                                        : "[&>*]:stroke-slate-light-active"
                                }
                            />
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid gap-2">
                <Label>Your Feedback</Label>
                <Textarea
                    name="comment"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share your experience at the museum..."
                    required
                    disabled={!isEditing}
                    className={!isEditing ? "bg-gray-50 cursor-default" : ""}
                    maxLength={1000}
                />
                <p className="text-c1 text-grey-600">
                    {comment.length}/1000 characters
                </p>
                {comment.trim().length > 0 && comment.trim().length < 10 && (
                    <p className="text-c1 text-red-500">Comment must be at least 10 characters.</p>
                )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-fit">
                {/* Show Edit button when not editing and has payload */}
                {payload && !isEditing && (
                    <Button type="button" onClick={handleEdit} variant="outline" className="cursor-pointer w-full sm:w-auto">
                        Edit Review
                    </Button>
                )}

                {/* Show Cancel and Update buttons when editing and has payload */}
                {payload && isEditing && (
                    <>
                        <Button type="button" onClick={handleCancel} variant="outline" className="cursor-pointer w-full sm:w-auto">
                            Cancel
                        </Button>
                        {isFormValid ? (
                            <Button type="submit" className="cursor-pointer w-full sm:w-auto" disabled={isLoading}>
                                {isLoading && <Image src={"/loading/loading.svg"} className="w-7 h-7 object-cover" width={28} height={28} alt="loading" />}
                                Update Review
                            </Button>
                        ) : (
                            <Button type="button" className="cursor-pointer pointer-events-none w-full sm:w-auto" disabled>
                                Update Review
                            </Button>
                        )}
                    </>
                )}

                {/* Show Submit button when no payload (new review) */}
                {!payload && (
                    <>
                        {isFormValid ? (
                            <Button type="submit" className="cursor-pointer w-full sm:w-auto" disabled={isLoading}>
                                {isLoading && <Image src={"/loading/loading.svg"} className="w-7 h-7 object-cover" width={28} height={28} alt="loading" />}
                                Submit Review
                            </Button>
                        ) : (
                            <Button type="button" className="cursor-pointer pointer-events-none w-full sm:w-auto" disabled>
                                Submit Review
                            </Button>
                        )}
                    </>
                )}
            </div>
        </form>
    );
};
