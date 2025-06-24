export const TrendingSkeleton = () => {
    return (
        <>
            <div className="grid w-full gap-5 p-5 rounded-md bg-white shadow-600">
                <div className="flex w-full justify-between items-start gap-3 pb-5 border-b border-grey-100">
                    <div className="grid gap-4">
                        {/* Title skeleton */}
                        <div className="h-4 bg-grey-100 rounded w-24"></div>
                        {/* Amount skeleton */}
                        <div className="h-7 bg-grey-100 rounded w-16"></div>
                    </div>
                    {/* Icon skeleton */}
                    <div className="flex items-center justify-center w-10 h-10 bg-grey-100 rounded-full">
                        <div className="w-5 h-5 bg-grey-200 rounded"></div>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-1">
                    <div className="flex items-center gap-1">
                        {/* Arrow icon skeleton */}
                        <div className="w-4 h-4 bg-grey-100 rounded"></div>
                        {/* Percentage skeleton */}
                        <div className="h-4 bg-grey-100 rounded w-8"></div>
                    </div>
                    {/* "from last month" text skeleton */}
                    <div className="h-4 bg-grey-100 rounded w-20"></div>
                </div>
            </div>
        </>
    );
}
