import Innercard from "@/components/feature/card/inner-card";
import Maincard from "@/components/feature/card/main-card";
import TrendCard from "@/components/feature/card/trend-card";
import { SearchTable } from "@/components/feature/input/search-table";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { Bank } from "iconsax-reactjs";
import React, { JSX } from "react";
import { MuseumTabbar } from "./_components/museum-tabbar";
import Pagination from "@/components/feature/lib/pagination";
import { Showing } from "@/components/feature/lib/showing";
import { MuseumCard } from "./_components/museum-card";
import { CategorySelect } from "./_components/category-select";
import { apiRequest } from "@/utils/api";
import { Museum, MuseumCategoryProps } from "@/types/museum";
import { ApiResponse, PageProps, PaginatedPayload } from "@/types/response";
import { OverviewAdminMuseum } from "@/types/overview";
export default async function MuseumPage({searchParams}: PageProps): Promise<JSX.Element> {
    const breadcrumbs = ["Home", "Museum"];

    // Resolve search params
    const resolveSearchParams = await searchParams;
    const currentTab = (resolveSearchParams?.tab as string) || "all";
    const page = (resolveSearchParams?.page as string) || "1";
    const search = (resolveSearchParams?.search as string) || "";
    const category = (resolveSearchParams?.category as string) || "-1";

    const responseCategory = await apiRequest<
        ApiResponse<MuseumCategoryProps[]>
    >("/museum/categories/museum-category");
    const categories = responseCategory?.payload || [];

    // eslint-disable-next-line prefer-const
    let tabCounts = { all: 0, request: 0, approve: 0 };
    try {
        const allResponse = await apiRequest<
            ApiResponse<PaginatedPayload<Museum>>
        >(`/museums/filter?page=1&size=1&status=ALL`);
        tabCounts.all = allResponse?.payload?.pagination?.totalItems || 0;

        const requestResponse = await apiRequest<
            ApiResponse<PaginatedPayload<Museum>>
        >(`/museums/filter?page=1&size=1&status=REQUEST`);
        tabCounts.request =
            requestResponse?.payload?.pagination?.totalItems || 0;

        const approvedResponse = await apiRequest<
            ApiResponse<PaginatedPayload<Museum>>
        >(`/museums/filter?page=1&size=1&status=APPROVED`);
        tabCounts.approve =
            approvedResponse?.payload?.pagination?.totalItems || 0;

        // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
    }
    let museums: Museum[] = [];
    let pagination = {
        totalItems: 0,
        totalPages: 1,
        currentPage: 1,
        pageSize: 10,
    };

    try {
        const statusMap: { [key: string]: string } = {
            all: "ALL",
            request: "REQUEST", 
            approve: "APPROVED", 
        };

        const status = statusMap[currentTab] || "ALL";
        const categoryParam = category === "-1" ? "" : category;

        const apiUrl = `/museums/filter?page=${page}&size=10&search=${encodeURIComponent(
            search
        )}&museumCategoryId=${categoryParam}&status=${status}&museumSort=popular`;

        const response = await apiRequest<
            ApiResponse<PaginatedPayload<Museum>>
        >(apiUrl);

        if (response?.payload?.items) {
            museums = response.payload.items.map((museum) => ({
                ...museum,
                // Set status based on isApproved field for MuseumCard filtering
                status: museum.isApproved ? "approve" : "request",
            }));
            pagination = response.payload.pagination || pagination;
        }
    } catch (error) {
        console.error("Error fetching museums in MuseumPage:", error);
        museums = [];
    }
    
    const responseMusuem = await apiRequest<ApiResponse<OverviewAdminMuseum>>("/museums/stat");
    const statisMuseum = responseMusuem?.payload || null;

    return (
        <>
            <Breadcrumb main="User Management" items={breadcrumbs} />
            <Maincard>
                <div className="grid grid-cols-3 w-full gap-7">
                    <TrendCard
                        title="Total Museums"
                        amount={statisMuseum?.totalMuseum?.value || 0}
                        icon={<Bank />}
                        percent={
                            statisMuseum?.totalMuseum?.percentageChange || 0
                        }
                    />
                    <TrendCard
                        title="New Museums"
                        amount={statisMuseum?.newMuseum?.value || 0}
                        icon={<Bank />}
                        percent={statisMuseum?.newMuseum?.percentageChange || 0}
                    />
                </div>
                <Innercard className="pt-0">
                    <MuseumTabbar tabCounts={tabCounts} />
                    <div className="flex w-full justify-between gap-5 mt-7">
                        <CategorySelect
                            categories={categories}
                            currentCategory={category}
                        />
                        <SearchTable />
                    </div>
                    <MuseumCard museums={museums} currentTab={currentTab} />
                    <div className="flex w-full justify-between items-center gap-5 pt-7">
                        <Pagination paging={pagination} />
                        <Showing />
                    </div>
                </Innercard>
            </Maincard>
        </>
    );
}
