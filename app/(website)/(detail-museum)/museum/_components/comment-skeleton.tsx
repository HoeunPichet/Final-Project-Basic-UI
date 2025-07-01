import { FC } from "react";

export const CommentSkeleton: FC = () => {
    return (
        <div className="grid w-full gap-6 sm:gap-8">
            {[...Array(3)].map((_, i) => (
                <div key={i} className="flex flex-col w-full gap-4 sm:gap-6 md:gap-7 py-6 sm:py-8 border-b border-grey-100 animate-pulse">
                    {/* Header: Avatar + Name + Date + Rating */}
                    <div className="flex flex-col sm:flex-row w-full justify-between items-start sm:items-center gap-3 sm:gap-5">
                        {/* Avatar + Name & Date */}
                        <div className="flex items-center gap-2 sm:gap-3">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-13 md:h-13 rounded-full bg-grey-200"></div>
                            <div className="flex flex-col gap-1 sm:gap-2 min-w-0">
                                <div className="w-24 sm:w-32 h-4 bg-grey-200 rounded-md"></div> {/* Name */}
                                <div className="w-20 sm:w-24 h-3 bg-grey-200 rounded-md"></div> {/* Date */}
                            </div>
                        </div>

                        {/* Rating Stars */}
                        <div className="flex gap-1 sm:gap-1.5 self-start sm:self-center">
                            {[...Array(5)].map((_, idx) => (
                                <div key={idx} className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 shrink-0 bg-grey-200 rounded-md"></div>
                            ))}
                        </div>
                    </div>

                    {/* Comment Line */}
                    <div className="flex flex-col gap-2">
                        <div className="w-full h-4 bg-grey-200 rounded-md"></div>
                        <div className="w-5/6 h-4 bg-grey-200 rounded-md"></div>
                        <div className="w-2/3 h-4 bg-grey-200 rounded-md"></div>
                    </div>
                </div>
            ))}
        </div>
    );
}
