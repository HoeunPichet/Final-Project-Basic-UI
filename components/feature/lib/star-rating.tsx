import { Star1 } from "iconsax-reactjs";
import React from "react";

type StarRatingProps = {
    rating: number | undefined;
    size?: number;
    className?: string;
};

const StarRating: React.FC<StarRatingProps> = ({ rating = 0, size = 24, className = "text-slate-light-active [&>*]:stroke-slate-light-active" }) => {
    const stars = [];

    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.25 && rating % 1 < 0.75;
    // const totalStars = hasHalfStar ? fullStars + 1 : Math.round(rating);

    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            // Full Star
            stars.push(
                <Star1 key={`rating-${i}`} size={size} className="fill-yellow [&>*]:stroke-yellow" />
            );
        } else if (i === fullStars && hasHalfStar) {
            // Half Star: Overlay Bold and Outline with clipping
            stars.push(
                <div key={`half-${i}`} className="relative" style={{ width: size, height: size }}>
                    <Star1
                        size={size}
                        variant="Outline"
                        className="absolute top-0 left-0 text-yellow [&>*]:stroke-yellow"
                    />
                    <div
                        className="absolute top-0 left-0 overflow-hidden"
                        style={{ width: size / 2, height: size }}
                    >
                        <Star1 key={`rating-${i}`} size={size} className="fill-yellow [&>*]:stroke-yellow" />
                    </div>
                </div>
            );
        } else {
            // Empty Star
            stars.push(
                <Star1
                    key={`empty-${i}`}
                    size={size}
                    variant="Outline"
                    className={className}
                />
            );
        }
    }

    return <div className="flex gap-1">{stars}</div>;
};

export default StarRating;
