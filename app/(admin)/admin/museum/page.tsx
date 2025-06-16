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
import { Museum, MuseumCategoryProps } from "@/types/museum";
import { ApiResponse, PageProps, PaginatedPayload } from "@/types/response";
import { auth } from "@/auth";
import Innercard from '@/components/feature/card/inner-card';
import Maincard from '@/components/feature/card/main-card';
import TrendCard from '@/components/feature/card/trend-card';
import { SearchTable } from '@/components/feature/input/search-table';
import { Breadcrumb } from '@/components/layout/breadcrumb'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Bank } from 'iconsax-reactjs';
import { JSX } from 'react'
import { MuseumTabbar } from './_components/museum-tabbar';
import Pagination from '@/components/feature/lib/pagination';
import { Showing } from '@/components/feature/lib/showing';
import { MuseumCard } from './_components/museum-card';

export default async function MuseumPage({ searchParams }: PageProps): Promise<JSX.Element> {
export default function MusuemAdminPage(): JSX.Element {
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
        const status = currentTab === "all" ? "ALL" : currentTab.toUpperCase();
        const categoryParam = category === "-1" ? "" : category;
        console.log("API URL:", `/museums/filter?page=${page}&size=10&search=${encodeURIComponent(search)}&museumCategoryId=${categoryParam}&status=${status}&museumSort=popular`);
        const response = await apiRequest<ApiResponse<PaginatedPayload<Museum>>>(
            `/museums/filter?page=${page}&size=10&search=${encodeURIComponent(search)}&museumCategoryId=${categoryParam}&status=${status}&museumSort=popular`
        );
        console.log("MuseumPage API response:", JSON.stringify(response, null, 2));
        museums = (response?.payload?.items || []).map((museum) => ({
            ...museum,
            status: museum.isApproved ? "approve" : "request",
        }));
        pagination = response?.payload?.pagination || pagination;
    } catch (error) {
        console.error("Error fetching museums in MuseumPage:", error);
        museums = [];
    }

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
                        <Select name="category" defaultValue={category}>
                            <SelectTrigger className="w-60">
                                <SelectValue placeholder="All categories" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="-1">All categories</SelectItem>
                                {categories.map((cat) => (
                                    <SelectItem key={cat.museumCategoryId ?? ""} value={cat.museumCategoryId ?? ""}>
                                        {cat.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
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

