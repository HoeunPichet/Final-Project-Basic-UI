import Innercard from "@/components/feature/card/inner-card";
import Maincard from "@/components/feature/card/main-card";
import TrendCard from "@/components/feature/card/trend-card";
import { SearchTable } from "@/components/feature/input/search-table";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Bank } from "iconsax-reactjs";
import React, { JSX } from "react";
import { MuseumTabbar } from "./_components/museum-tabbar";
import Pagination from "@/components/feature/lib/pagination";
import { Showing } from "@/components/feature/lib/showing";
import { MuseumCard } from "./_components/museum-card";
import { apiRequest } from "@/utils/api";
import { Museum, MuseumPayload } from "@/types/museum";
import { PageProps } from "@/types/response";
import { ApiResponse } from "@/types/response";

// This tells Next.js that this is a Server Component
export default async function MuseumPage({
    searchParams,
}: PageProps): Promise<JSX.Element> {
    const breadcrumbs = ["Home", "Museum"];

    // Resolve search params for the current tab
    const resolveSearchParams = await searchParams;
    const currentTab = (resolveSearchParams?.tab as string) || "all";

    // Fetch museum data from the API
    let museums: Museum[] = [];
    const response = await apiRequest<ApiResponse<MuseumPayload>>(
        `/museums?page=1&size=10&status=${currentTab.toUpperCase()}`
    );
    // Map isApproved to status for MuseumCard
    museums = (response?.payload?.items || []).map((museum) => ({
        ...museum,
        status: museum.isApproved ? "approve" : "request",
    }));

    return (
        <>
            <Breadcrumb main="User Management" items={breadcrumbs} />
            <Maincard>
                <div className="grid grid-cols-3 w-full gap-7">
                    <TrendCard
                        title="Total Museums"
                        amount={1534}
                        icon={<Bank />}
                        percent={5.5}
                    />
                    <TrendCard
                        title="New Museums"
                        amount={48}
                        icon={<Bank />}
                        percent={10}
                    />
                </div>
                <Innercard>
                    <MuseumTabbar />
                    <div className="flex w-full justify-between gap-5 mt-7">
                        <Select name="category">
                            <SelectTrigger className="w-60">
                                <SelectValue placeholder="All catetories" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="-1">
                                    All catetories
                                </SelectItem>
                                <SelectItem value="1">History</SelectItem>
                                <SelectItem value="2">Art</SelectItem>
                                <SelectItem value="3">Science</SelectItem>
                            </SelectContent>
                        </Select>
                        <SearchTable />
                    </div>
                    <MuseumCard museums={museums} currentTab={currentTab} />
                    <div className="flex w-full justify-between items-center gap-5 pt-7">
                        <Pagination />
                        <Showing />
                    </div>
                </Innercard>
            </Maincard>
        </>
    );
}
