import React from "react";

// Hero Skeleton
export const HeroSkeleton = () => (
    <div className="relative h-[25rem] sm:h-[30rem] md:h-[35rem] lg:h-[40rem] w-full bg-gradient-to-br from-grey-100 to-grey-200 animate-pulse">
        <div className="absolute inset-0 flex items-center justify-center px-4">
            <div className="text-center space-y-4 sm:space-y-6">
                <div className="h-12 sm:h-16 bg-grey-200 rounded-lg w-64 sm:w-80 md:w-96 max-w-full mx-auto"></div>
                <div className="h-2 bg-grey-200 rounded-full w-20 sm:w-24 md:w-32 mx-auto"></div>
                <div className="space-y-2">
                    <div className="h-4 sm:h-6 bg-grey-200 rounded w-60 sm:w-72 md:w-80 max-w-full mx-auto"></div>
                    <div className="h-4 sm:h-6 bg-grey-200 rounded w-48 sm:w-60 md:w-72 max-w-full mx-auto"></div>
                </div>
                <div className="h-10 sm:h-12 bg-grey-200 rounded-full w-24 sm:w-32 mx-auto"></div>
            </div>
        </div>
    </div>
);

// Content Skeleton
export const ContentSkeleton = () => (
    <div className="py-12 sm:py-16 md:py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-5 order-2 lg:order-1">
                    <div className="h-64 sm:h-80 md:h-96 bg-grey-100 rounded-2xl animate-pulse"></div>
                </div>
                <div className="lg:col-span-7 order-1 lg:order-2 space-y-4 sm:space-y-6">
                    <div className="h-8 sm:h-10 md:h-12 bg-grey-100 rounded w-3/4 animate-pulse"></div>
                    <div className="h-2 bg-grey-100 rounded w-16 sm:w-20 md:w-24 animate-pulse"></div>
                    <div className="space-y-3 sm:space-y-4">
                        <div className="h-4 bg-grey-100 rounded animate-pulse"></div>
                        <div className="h-4 bg-grey-100 rounded animate-pulse"></div>
                        <div className="h-4 bg-grey-100 rounded w-5/6 animate-pulse"></div>
                        <div className="h-4 bg-grey-100 rounded w-4/5 animate-pulse"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

// Mission/Vision Skeleton
export const MissionVisionSkeleton = () => (
    <div className="py-12 sm:py-16 md:py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
                <div className="h-8 sm:h-10 md:h-12 bg-grey-100 rounded w-48 sm:w-56 md:w-64 mx-auto animate-pulse"></div>
            </div>
            <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-3 space-y-6 sm:space-y-8">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-start space-x-4 sm:space-x-6">
                            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-grey-100 rounded-2xl animate-pulse flex-shrink-0"></div>
                            <div className="flex-1 space-y-2">
                                <div className="h-5 sm:h-6 md:h-8 bg-grey-100 rounded w-1/2 animate-pulse"></div>
                                <div className="h-4 bg-grey-100 rounded animate-pulse"></div>
                                <div className="h-4 bg-grey-100 rounded w-4/5 animate-pulse"></div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="lg:col-span-2">
                    <div className="h-64 sm:h-80 md:h-96 bg-grey-100 rounded-2xl animate-pulse"></div>
                </div>
            </div>
        </div>
    </div>
);

// Gallery Skeleton
export const GallerySkeleton = () => (
    <div className="py-12 sm:py-16 md:py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
                <div className="h-8 sm:h-10 md:h-12 bg-grey-100 rounded w-40 sm:w-48 mx-auto animate-pulse"></div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-3 sm:gap-4 md:gap-6 h-[20rem] sm:h-[24rem] md:h-[28rem] lg:h-[32rem]">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
                    <div key={i} className="bg-grey-100 rounded-2xl animate-pulse"></div>
                ))}
            </div>
        </div>
    </div>
);

// Strategy Skeleton
export const StrategySkeleton = () => (
    <div className="py-12 sm:py-16 md:py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
                <div className="h-8 sm:h-10 md:h-12 bg-grey-100 rounded w-48 sm:w-56 md:w-64 mx-auto animate-pulse"></div>
            </div>
            <div className="text-center mb-8 sm:mb-12">
                <div className="h-5 sm:h-6 md:h-7 bg-grey-100 rounded w-64 sm:w-80 max-w-full mx-auto animate-pulse"></div>
            </div>
            <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8 px-4">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-start space-x-4 sm:space-x-6">
                        <div className="w-12 h-12 sm:w-16 sm:h-16 bg-grey-100 rounded-2xl animate-pulse flex-shrink-0"></div>
                        <div className="flex-1 space-y-2 pt-1 sm:pt-2">
                            <div className="h-6 sm:h-7 md:h-8 bg-grey-100 rounded w-1/2 animate-pulse"></div>
                            <div className="h-4 bg-grey-100 rounded animate-pulse"></div>
                            <div className="h-4 bg-grey-100 rounded w-4/5 animate-pulse"></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

// Team Skeleton
export const TeamSkeleton = () => (
    <div className="py-12 sm:py-16 md:py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
                <div className="h-8 sm:h-10 md:h-12 bg-grey-100 rounded w-48 sm:w-56 md:w-64 mx-auto animate-pulse"></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                    <div key={i} className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-lg">
                        <div className="space-y-4 sm:space-y-6">
                            <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 bg-grey-100 rounded-full mx-auto animate-pulse"></div>
                            <div className="h-5 sm:h-6 md:h-7 bg-grey-100 rounded w-3/4 mx-auto animate-pulse"></div>
                            <div className="flex gap-1.5 sm:gap-2 justify-center">
                                <div className="h-5 sm:h-6 bg-grey-100 rounded-full w-16 sm:w-20 animate-pulse"></div>
                                <div className="h-5 sm:h-6 bg-grey-100 rounded-full w-20 sm:w-24 animate-pulse"></div>
                            </div>
                            <div className="space-y-2">
                                <div className="h-3 sm:h-4 bg-grey-100 rounded animate-pulse"></div>
                                <div className="h-3 sm:h-4 bg-grey-100 rounded w-5/6 animate-pulse"></div>
                                <div className="h-3 sm:h-4 bg-grey-100 rounded w-4/5 animate-pulse"></div>
                            </div>
                            <div className="flex gap-2 sm:gap-3 justify-center">
                                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-grey-100 rounded-full animate-pulse"></div>
                                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-grey-100 rounded-full animate-pulse"></div>
                                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-grey-100 rounded-full animate-pulse"></div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

// Full Page Loading Skeleton
export const AboutUsSkeleton = () => (
    <div className="min-h-screen bg-gradient-to-br from-grey-100 to-white">
        <HeroSkeleton />
        <ContentSkeleton />
        <MissionVisionSkeleton />
        <GallerySkeleton />
        <StrategySkeleton />
        <TeamSkeleton />
    </div>
);
