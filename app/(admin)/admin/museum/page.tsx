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
import { CategorySelect } from "./_components/category-select";
import { apiRequest } from "@/utils/api";
import { Museum, MuseumCategoryProps } from "@/types/museum";
import { ApiResponse, PageProps, PaginatedPayload } from "@/types/response";
import { auth } from "@/auth";

export default async function MuseumPage({ searchParams }: PageProps): Promise<JSX.Element> {
    const breadcrumbs = ["Home", "Museum"];

    // Resolve search params
    const resolveSearchParams = await searchParams;
    const currentTab = (resolveSearchParams?.tab as string) || "all";
    const page = (resolveSearchParams?.page as string) || "1";
    const search = (resolveSearchParams?.search as string) || "";
    const category = (resolveSearchParams?.category as string) || "-1";

    // Debug session
    const session = await auth();
    console.log("MuseumPage session:", {
        hasSession: !!session,
        hasToken: !!(session as any)?.user?.payload?.token,
    });

    // Fetch categories
    const responseCategory = await apiRequest<ApiResponse<MuseumCategoryProps[]>>("/museum/categories/museum-category");
    const categories = responseCategory?.payload || [];
    console.log("MuseumPage categories:", JSON.stringify(categories, null, 2));

    // Fetch museum data
    let museums: Museum[] = [];
    let pagination = { totalItems: 0, totalPages: 1, currentPage: 1, pageSize: 10 };
    
    try {
        // Fixed status mapping - the API expects specific status values
        const statusMap: { [key: string]: string } = {
            all: "ALL",
            request: "REQUEST", // For pending museums
            approve: "APPROVED", // For approved museums
        };
        
        const status = statusMap[currentTab] || "ALL";
        const categoryParam = category === "-1" ? "" : category;

        const apiUrl = `/museums/filter?page=${page}&size=10&search=${encodeURIComponent(search)}&museumCategoryId=${categoryParam}&status=${status}&museumSort=popular`;
        // console.log("API URL:", apiUrl);
        
        const response = await apiRequest<ApiResponse<PaginatedPayload<Museum>>>(apiUrl);
        // console.log("MuseumPage API response:", JSON.stringify(response, null, 2));
        
        if (response?.payload?.items) {
            museums = response.payload.items.map((museum) => ({
                ...museum,
                // Set status based on isApproved field for MuseumCard filtering
                status: museum.isApproved ? "approve" : "request",
            }));
            pagination = response.payload.pagination || pagination;
        }
    } catch (error) {
        // console.error("Error fetching museums in MuseumPage:", error);
        museums = [];
    }

    // console.log("Final museums data:", museums);
    // console.log("Current tab:", currentTab);
    console.log("Museums after status mapping:", museums.map(m => ({ name: m.name, isApproved: m.isApproved, status: m.status })));

    return (
        <>
            <Breadcrumb main="User Management" items={breadcrumbs} />
            <Maincard>
                <div className="grid grid-cols-3 w-full gap-7">
                    <TrendCard title="Total Museums" amount={1534} icon={<Bank />} percent={5.5} />
                    <TrendCard title="New Museums" amount={48} icon={<Bank />} percent={10} />
                </div>
                <Innercard>
                    <MuseumTabbar />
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