"use client"

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Star1 } from "iconsax-reactjs";
import { FC, useState } from "react";

export const SubmitReview: FC = () => {
    const [rating, setRating] = useState<number>(0); // 0 to 5

    const handleStarClick = (index: number) => {
        setRating(index + 1); // Since index starts at 0, +1 gives 1-5
    };

    return (
        <form className="grid w-full shadow-600 rounded-md p-10 gap-7">
            <h5 className="text-left text-h5 text-grey-900">Write Your Review</h5>
            <div className="grid gap-2">
                <Label>Your Rating</Label>
                <div className="flex gap-1.5">
                    {[...Array(5)].map((_, i) => (
                        <button
                            key={i}
                            type="button"
                            onClick={() => handleStarClick(i)}
                            className="focus:outline-none cursor-pointer"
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
                <Textarea placeholder="Share your experience at the museum..."></Textarea>
            </div>
            <div className="w-fit">
                <Button>Submit Review</Button>
            </div>
        </form>
    );
};
