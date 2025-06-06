"use client";

import React from "react";

type EventSkeletonProps = {
    count?: number;
};

export const EventSkeleton: React.FC<EventSkeletonProps> = ({ count = 6 }) => {
    return (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7 xl:gap-10 w-full">
            {Array.from({ length: count }).map((_, i) => (
                <div
                    key={i}
                    className="overflow-hidden shadow-300 rounded-md bg-white animate-pulse"
                >
                    {/* Image placeholder */}
                    <div className="w-full h-72 bg-grey-100" />

                    {/* Content section */}
                    <div className="p-7 space-y-5">
                        <div className="w-full h-px bg-gradient-to-r from-transparent via-primary-700 to-transparent" />

                        {/* Title */}
                        <div className="h-5 bg-grey-200 rounded w-2/3" />
                        {/* Subtitle */}
                        <div className="h-4 bg-grey-100 rounded w-1/3" />
                        {/* Content lines */}
                        <div className="h-4 bg-grey-100 rounded w-full" />
                        <div className="h-4 bg-grey-100 rounded w-5/6" />
                        <div className="h-4 bg-grey-100 rounded w-2/3" />

                        {/* Date section */}
                        <div className="flex items-center gap-2">
                            <div className="w-5 h-5 bg-grey-200 rounded-full" />
                            <div className="h-4 bg-grey-100 rounded w-1/2" />
                        </div>

                        <div className="w-full h-px bg-gradient-to-r from-transparent via-primary-700 to-transparent" />
                    </div>
                </div>
            ))}
        </div>
    );
};

export default EventSkeleton;
