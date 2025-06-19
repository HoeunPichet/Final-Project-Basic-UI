

// Main skeleton component for the museum list
export const ArtifactSkeleton = ({ count = 4 }: { count?: number }) => (
    <div className="w-full grid gap-5">
        {[...Array(count)].map((_, index) => (
            <section key={index} className="flex gap-5 animate-pulse">
                <div className="flex border-1 border-grey-400 gap-15 p-4 rounded-md flex-1">
                    <div className="flex-1">
                        {/* Title skeleton */}
                        <div className="h-6 bg-gray-200 rounded-md w-3/4 mb-2"></div>

                        {/* Description skeleton - multiple lines */}
                        <div className="space-y-2">
                            <div className="h-4 bg-gray-200 rounded-md w-full"></div>
                            <div className="h-4 bg-gray-200 rounded-md w-full"></div>
                            <div className="h-4 bg-gray-200 rounded-md w-5/6"></div>
                        </div>
                    </div>

                    {/* 3D Model viewer skeleton */}
                    <div className="bg-[#F4F6F8] rounded-lg flex justify-center">
                        <div className="w-40 h-40 bg-gray-200 rounded-lg"></div>
                    </div>
                </div>

                {/* Action buttons skeleton */}
                <div className="flex flex-col gap-3">
                    <div className="h-10 w-10 bg-gray-200 rounded-md"></div>
                    <div className="h-10 w-10 bg-gray-200 rounded-md"></div>
                </div>
            </section>
        ))}
    </div>
);
