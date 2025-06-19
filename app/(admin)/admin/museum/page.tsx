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
import { auth } from "@/auth";
export default async function MuseumPage({
    searchParams,
}: PageProps): Promise<JSX.Element> {
    const breadcrumbs = ["Home", "Museum"];

    // Resolve search params
    const resolveSearchParams = await searchParams;
    const currentTab = (resolveSearchParams?.tab as string) || "all";
    const page = (resolveSearchParams?.page as string) || "1";
    const search = (resolveSearchParams?.search as string) || "";
    const category = (resolveSearchParams?.category as string) || "-1";

    // // Debug session
    // const session = await auth();
    // console.log("MuseumPage session:", {
    //     hasSession: !!session,
    //     hasToken: !!(session as any)?.user?.payload?.token,
    // });
    const session = await auth();
    // console.log("All session are:",session)
    const token = session?.user?.payload?.token;
    // console.log("All the token are :",token)

    // Fetch categories
    const responseCategory = await apiRequest<
        ApiResponse<MuseumCategoryProps[]>
    >("/museum/categories/museum-category");
    const categories = responseCategory?.payload || [];
    // console.log("MuseumPage categories:", JSON.stringify(categories, null, 2));

    // Fetch counts for each tab
    // eslint-disable-next-line prefer-const
    let tabCounts = { all: 0, request: 0, approve: 0 };
    try {
        // Get total count (all museums)
        const allResponse = await apiRequest<
            ApiResponse<PaginatedPayload<Museum>>
        >(`/museums/filter?page=1&size=1&status=ALL`);
        tabCounts.all = allResponse?.payload?.pagination?.totalItems || 0;

        // Get request count
        const requestResponse = await apiRequest<
            ApiResponse<PaginatedPayload<Museum>>
        >(`/museums/filter?page=1&size=1&status=REQUEST`);
        tabCounts.request =
            requestResponse?.payload?.pagination?.totalItems || 0;

        // Get approved count
        const approvedResponse = await apiRequest<
            ApiResponse<PaginatedPayload<Museum>>
        >(`/museums/filter?page=1&size=1&status=APPROVED`);
        tabCounts.approve =
            approvedResponse?.payload?.pagination?.totalItems || 0;

        // console.log("Tab counts:", tabCounts);
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
        // console.error("Error fetching tab counts:", error);
    }

    // Fetch museum data
    let museums: Museum[] = [];
    let pagination = {
        totalItems: 0,
        totalPages: 1,
        currentPage: 1,
        pageSize: 10,
    };

    try {
        // Fixed status mapping - the API expects specific status values
        const statusMap: { [key: string]: string } = {
            all: "ALL",
            request: "REQUEST", // For pending museums
            approve: "APPROVED", // For approved museums
        };

        const status = statusMap[currentTab] || "ALL";
        const categoryParam = category === "-1" ? "" : category;

        // console.log("API Parameters:", {
        //     page,
        //     size: 10,
        //     search,
        //     museumCategoryId: categoryParam,
        //     status,
        //     museumSort: "popular"
        // });

        const apiUrl = `/museums/filter?page=${page}&size=10&search=${encodeURIComponent(
            search
        )}&museumCategoryId=${categoryParam}&status=${status}&museumSort=popular`;
        // console.log("API URL:", apiUrl);

        const response = await apiRequest<
            ApiResponse<PaginatedPayload<Museum>>
        >(apiUrl);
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
        console.error("Error fetching museums in MuseumPage:", error);
        museums = [];
    }

    // console.log("Final museums data:", museums);
    // console.log("Current tab:", currentTab);
    console.log(
        "Museums after status mapping:",
        museums.map((m) => ({
            name: m.name,
            isApproved: m.isApproved,
            status: m.status,
        }))
    );
    // fetch trendcard data
    const res = await fetch("http://34.143.146.124:9125/api/v1/museums/stat", {
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': "Application/json"
        }
    })
    const data = await res.json();
    console.log("All the data is:", data)
    const totalMuseum = data.payload.totalMuseum;
    const newMuseum = data.payload.newMuseum;

    return (
        <>
            <Breadcrumb main="User Management" items={breadcrumbs} />
            <Maincard>
                <div className="grid grid-cols-3 w-full gap-7">
                    <TrendCard
                        title="Total Museums"
                        amount={totalMuseum.value}
                        icon={<Bank />}
                        percent={totalMuseum.percentageChange}
                    />
                    <TrendCard
                        title="New Museums"
                        amount={newMuseum.value}
                        icon={<Bank />}
                        percent={newMuseum.percentageChange}
                    />
                </div>
                <Innercard>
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
