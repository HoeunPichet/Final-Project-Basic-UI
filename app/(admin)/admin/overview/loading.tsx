import Innercard from "@/components/feature/card/inner-card";
import Maincard from "@/components/feature/card/main-card";
import { BreadcrumbSkeleton } from "@/components/feature/fallback/breadcrumb-skeleton";
import { TableSkeleton } from "@/components/feature/fallback/table-skeleton";
import { TrendingSkeleton } from "@/components/feature/fallback/trending-skeleton";

export default function AdminOverviewLoading() {
    return (
        <>
            <BreadcrumbSkeleton />
            <Maincard>
                <div className="grid w-full grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-7 animate-pulse">
                    <TrendingSkeleton />
                    <TrendingSkeleton />
                    <TrendingSkeleton />
                </div>
                <div className="grid grid-cols-5 gap-7">
                    <Innercard className="col-span-full lg:col-span-3">
                        <div className="grid gap-5 w-full">
                            <div className="flex w-full gap-3 justify-between">
                                <div className="w-28 h-7 bg-grey-100 rounded-md"></div>
                                <div className="w-20 h-7 bg-grey-100 rounded-md"></div>
                            </div>
                            <div className="w-full rounded-md h-96 bg-grey-100"></div>
                        </div>
                    </Innercard>
                    <Innercard className="col-span-full lg:col-span-2">
                        <div className="grid gap-5 w-full">
                            <div className="flex w-full gap-3 justify-between">
                                <div className="w-28 h-7 bg-grey-100 rounded-md"></div>
                                <div className="w-20 h-7 bg-grey-100 rounded-md"></div>
                            </div>
                            <div className="w-full rounded-md h-96 bg-grey-100"></div>
                        </div>
                    </Innercard>
                </div>
                <Innercard>
                    <div className="flex w-full gap-3 justify-between">
                        <div className="w-28 h-7 bg-grey-100 rounded-md"></div>
                        <div className="w-20 h-7 bg-grey-100 rounded-md"></div>
                    </div>
                    <TableSkeleton row={5} column={6} />
                </Innercard>
            </Maincard>
        </>
    );
}
