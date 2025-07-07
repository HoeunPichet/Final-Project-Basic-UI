import React, { FC } from 'react';

const BannerSkeleton = () => {
    return (
        <section className="bg-white relative lg:h-[32rem] overflow-hidden pd-screen pt-10 lg:pt-0 animate-pulse">
            {/* Background skeleton */}
            <div className="absolute inset-0 bg-grey-50"></div>

            {/* Left content skeleton */}
            <div className="lg:absolute z-10 top-1/2 left-10 lg:left-1/10 lg:-translate-y-1/2 flex flex-col gap-5">
                {/* Title skeleton */}
                <div className="flex flex-col gap-2">
                    <div className="h-12 w-80 bg-grey-100 rounded-md"></div>
                    <div className="h-12 w-72 bg-grey-100 rounded-md"></div>
                </div>

                {/* Description skeleton */}
                <div className="h-6 w-96 bg-grey-100 rounded-md"></div>

                {/* Button skeleton */}
                <div className="h-12 w-40 bg-grey-100 rounded-md"></div>
            </div>

            {/* Right 3D model skeleton */}
            <div className="lg:absolute top-1/2 right-1/2 lg:right-1/10 lg:-translate-y-1/2">
                <div className="w-4/5 lg:w-96 h-[26rem] lg:h-[32rem] mx-auto bg-grey-100 rounded-md"></div>
            </div>
        </section>
    );
};

const PopularMuseumSectionSkeleton = () => {
    return (
        <section className="flex flex-col gap-7 sm:gap-12 w-full pd-screen">
            {/* Section header skeleton */}
            <div className="flex w-full items-center justify-between gap-5">
                <div className="space-y-2">
                    <div className="h-8 w-64 bg-grey-100 rounded-md"></div>
                    <div className="h-6 w-48 bg-grey-100 rounded-md"></div>
                </div>
                <div className="h-6 w-24 bg-grey-100 rounded-md"></div>
            </div>

            {/* Museum cards skeleton */}
            <div className="grid lg:grid-cols-2 gap-6">
                {/* First card skeleton */}
                <div className="relative flex flex-col sm:flex-row lg:flex-col xl:flex-row bg-grey-50 rounded-md py-6">
                    <div className="basis-2/3 flex flex-col sm:flex-row gap-5 pb-5 sm:pb-0 lg:pb-5 xl:pb-0 pl-6">
                        <div className="flex pr-5 sm:pr-0 w-full sm:w-[8.25rem] h-56 sm:h-[11.75rem] shrink-0">
                            <div className="rounded-sm w-full h-full bg-grey-100"></div>
                        </div>
                        <div className="flex flex-col gap-4 pr-3 flex-1">
                            <div className="flex items-center gap-2.5">
                                <div className="flex gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <div key={i} className="w-4 h-4 bg-grey-100 rounded-sm"></div>
                                    ))}
                                </div>
                                <div className="h-4 w-20 bg-grey-100 rounded"></div>
                            </div>
                            <div className="space-y-2">
                                <div className="h-6 w-3/4 bg-grey-100 rounded"></div>
                            </div>
                            <div className="space-y-2">
                                <div className="h-4 w-full bg-grey-100 rounded"></div>
                                <div className="h-4 w-4/5 bg-grey-100 rounded"></div>
                            </div>
                            <div className="flex gap-5">
                                <div className="h-9 w-24 bg-grey-100 rounded"></div>
                                <div className="h-9 w-24 bg-grey-100 rounded"></div>
                            </div>
                        </div>
                    </div>
                    <div className="relative basis-1/3 px-6 pt-5 sm:pt-0 lg:pt-5 xl:pt-0 border-dashed border-grey-300 grid content-start gap-3 sm:gap-10 lg:gap-3 xl:gap-10 border-l-0 sm:border-l lg:border-l-0 xl:border-l">
                        <div className="h-5 w-24 bg-grey-100 rounded mx-auto"></div>
                        <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 bg-grey-100 rounded"></div>
                                <div className="h-4 w-40 bg-grey-100 rounded"></div>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 bg-grey-100 rounded"></div>
                                <div className="h-4 w-28 bg-grey-100 rounded"></div>
                            </div>
                        </div>
                        <div className="absolute -left-6 -top-6 sm:-top-12 lg:-top-6 xl:-top-12 bg-grey-100 rounded-full w-12 h-12"></div>
                        <div className="absolute -left-6 -bottom-12 bg-grey-100 rounded-full w-12 h-12"></div>
                        <div className="absolute -right-6 -top-6 sm:-top-12 lg:-top-6 xl:-top-12 bg-grey-100 rounded-full w-12 h-12"></div>
                        <div className="absolute -right-6 -bottom-12 bg-grey-100 rounded-full w-12 h-12"></div>
                    </div>
                </div>

                {/* Second card skeleton */}
                <div className="relative flex flex-col sm:flex-row lg:flex-col xl:flex-row bg-grey-50 rounded-md py-6">
                    <div className="basis-2/3 flex flex-col sm:flex-row gap-5 pb-5 sm:pb-0 lg:pb-5 xl:pb-0 pl-6 sm:order-last lg:order-first xl:order-last">
                        <div className="flex pr-5 sm:pr-0 w-full sm:w-[8.25rem] h-56 sm:h-[11.75rem] shrink-0">
                            <div className="rounded-sm w-full h-full bg-grey-100"></div>
                        </div>
                        <div className="flex flex-col gap-4 pr-3 flex-1">
                            <div className="flex items-center gap-2.5">
                                <div className="flex gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <div key={i} className="w-4 h-4 bg-grey-100 rounded-sm"></div>
                                    ))}
                                </div>
                                <div className="h-4 w-20 bg-grey-100 rounded"></div>
                            </div>
                            <div className="space-y-2">
                                <div className="h-6 w-3/4 bg-grey-100 rounded"></div>
                            </div>
                            <div className="space-y-2">
                                <div className="h-4 w-full bg-grey-100 rounded"></div>
                                <div className="h-4 w-4/5 bg-grey-100 rounded"></div>
                            </div>
                            <div className="flex gap-5">
                                <div className="h-9 w-24 bg-grey-100 rounded"></div>
                                <div className="h-9 w-24 bg-grey-100 rounded"></div>
                            </div>
                        </div>
                    </div>
                    <div className="relative basis-1/3 px-6 pt-5 sm:pt-0 lg:pt-5 xl:pt-0 border-dashed border-grey-300 grid content-start gap-3 sm:gap-10 lg:gap-3 xl:gap-10 border-r-0 sm:border-r lg:border-r-0 xl:border-r">
                        <div className="h-5 w-24 bg-grey-100 rounded mx-auto"></div>
                        <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 bg-grey-100 rounded"></div>
                                <div className="h-4 w-40 bg-grey-100 rounded"></div>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 bg-grey-100 rounded"></div>
                                <div className="h-4 w-28 bg-grey-100 rounded"></div>
                            </div>
                        </div>
                        <div className="absolute -left-6 -top-6 sm:-top-12 lg:-top-6 xl:-top-12 bg-grey-100 rounded-full w-12 h-12"></div>
                        <div className="absolute -left-6 -bottom-12 bg-grey-100 rounded-full w-12 h-12"></div>
                        <div className="absolute -right-6 -top-6 sm:-top-12 lg:-top-6 xl:-top-12 bg-grey-100 rounded-full w-12 h-12"></div>
                        <div className="absolute -right-6 -bottom-12 bg-grey-100 rounded-full w-12 h-12"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const MuseumEventSectionSkeleton = () => {
    return (
        <section className="flex flex-col gap-7 sm:gap-12 w-full pd-screen">
            {/* Section header skeleton */}
            <div className="flex w-full items-center justify-between gap-5">
                <div className="space-y-2">
                    <div className="h-8 w-64 bg-grey-100 rounded-md"></div>
                    <div className="h-6 w-48 bg-grey-100 rounded-md"></div>
                </div>
            </div>

            {/* Event content skeleton */}
            <div className="flex flex-col lg:flex-row gap-10 justify-between">
                {/* Left Side - Images Section */}
                <div className="w-full lg:w-1/2 flex flex-col p-6 md:p-10 rounded-md bg-grey-50 gap-6">
                    <div className="relative overflow-hidden">
                        <div className="absolute left-0 top-0 rounded-ee-md rounded-ss-md bg-grey-100 z-10">
                            <div className="h-6 w-32 bg-grey-100 px-5 py-1 rounded-ee-md rounded-ss-md"></div>
                        </div>
                        <div className="w-full h-44 bg-grey-100 rounded-md"></div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-6">
                        <div className="w-full md:max-w-1/2 h-44 bg-grey-100 rounded-md"></div>
                        <div className="w-full md:max-w-1/2 h-44 bg-grey-100 rounded-md"></div>
                    </div>
                </div>

                {/* Right Side - Content Section */}
                <article className="w-full lg:w-1/2 pt-6 md:pt-10 flex flex-col gap-5">
                    <div className="space-y-2">
                        <div className="h-8 w-full bg-grey-100 rounded"></div>
                        <div className="h-8 w-3/4 bg-grey-100 rounded"></div>
                    </div>
                    <div className="space-y-2">
                        <div className="h-4 w-full bg-grey-100 rounded"></div>
                        <div className="h-4 w-full bg-grey-100 rounded"></div>
                        <div className="h-4 w-3/5 bg-grey-100 rounded"></div>
                    </div>
                    <div className="w-full">
                        <div className="flex items-start gap-2 border-b pb-5">
                            <div className="w-5 h-5 bg-grey-100 rounded mt-0.5 flex-shrink-0"></div>
                            <div className="h-5 w-48 bg-grey-100 rounded"></div>
                        </div>
                        <div className="flex items-start gap-2 pt-5">
                            <div className="w-5 h-5 bg-grey-100 rounded mt-0.5 flex-shrink-0"></div>
                            <div className="space-y-1 flex-1">
                                <div className="h-5 w-64 bg-grey-100 rounded"></div>
                            </div>
                        </div>
                    </div>
                    <div className="mt-3">
                        <div className="h-12 w-36 bg-grey-100 rounded-md flex items-center gap-2 px-6">
                            <div className="h-4 w-20 bg-grey-100 rounded"></div>
                            <div className="w-6 h-6 bg-grey-100 rounded"></div>
                        </div>
                    </div>
                </article>
            </div>
        </section>
    );
};

export const ExploreSkeleton: FC = () => {
    return (
        <div className="grid w-full gap-12">
            <BannerSkeleton />
            <div className="container grid gap-12">
                <PopularMuseumSectionSkeleton />
                <MuseumEventSectionSkeleton />
            </div>
        </div>
    );
};

export default ExploreSkeleton;
