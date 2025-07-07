import Maincard from "@/components/feature/card/main-card";
import Innercard from "@/components/feature/card/inner-card";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import React, { JSX, Suspense } from "react";
import { GuideTabbar } from "@/app/(admin)/museum-owner/guides/_components/guide-tabbar";
import { User } from "iconsax-reactjs";
import { SearchTable } from "@/components/feature/input/search-table";
import { GuideData } from "@/app/(admin)/museum-owner/guides/_components/guide-data";
import { AddGuide } from "./_components/add-guide";
import { TableSkeleton } from "@/components/feature/fallback/table-skeleton";
import { ApiResponse, PageProps } from "@/types/response";
import Approval from "@/components/feature/admin-approval/approval";
import { apiRequest } from "@/utils/api";
import { ProfileMuseumProps } from "@/types/profile-museum";


export default async function GuidesPage({ searchParams }: PageProps): Promise<JSX.Element> {
    const breadcrumbs = ["Home", "Guides"];
    const responseProfile = await apiRequest<ApiResponse<ProfileMuseumProps>>(`/profile/museum-owner`, {
        fetchOptions: {
            next: {
                tags: ["profile-museum"]
            }
        }
    })
    const profile = responseProfile?.payload || null;
    const resolveSearchParams = await searchParams;
    const page = resolveSearchParams?.page || '1';
    const search = resolveSearchParams?.search || '';
    const show = resolveSearchParams?.show || '10';
    const status = resolveSearchParams?.status || '';
    const suspenseKey = `${status}-${page}-${search}-${show}`;
    if (profile && !profile.isApproved) {
        return (<Approval />);
    }
    return (
        <>
            <Breadcrumb main="Tour Management" items={breadcrumbs} />
            <Maincard>
                <Innercard className="space-y-5 pt-0">
                    <GuideTabbar />
                    <div className="flex justify-between items-center w-full gap-5">
                        <div className="flex gap-2 items-center">
                            <User size={24} className="[&>*]:stroke-primary-700" />
                            <h4 className="text-s1 text-grey-900">Guides</h4>
                        </div>
                        <div className="flex gap-5 items-center">
                            <SearchTable />
                            <AddGuide />
                        </div>
                    </div>

                    {/* Table */}
                    <Suspense key={suspenseKey} fallback={<TableSkeleton />}>
                        <GuideData searchParams={searchParams} />
                    </Suspense>
                </Innercard>
            </Maincard>
        </>
    )
}
