import Innercard from "@/components/feature/card/inner-card";
import Maincard from "@/components/feature/card/main-card";
import TrendCard from "@/components/feature/card/trend-card";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { Bank } from "iconsax-reactjs";
import React, { JSX } from "react";
import { MuseumInfo } from "./_components/museum-info";
import { apiRequest } from "@/utils/api";
import { ApiResponse, PageProps } from "@/types/response";
import { OverviewAdminMuseum } from "@/types/overview";
export default async function MuseumPage({ searchParams }: PageProps): Promise<JSX.Element> {
    const breadcrumbs = ["Home", "Museum"];

    const response = await apiRequest<ApiResponse<OverviewAdminMuseum>>("/museums/stat");
    const statistic = response?.payload || null;

    return (
        <>
            <Breadcrumb main="User Management" items={breadcrumbs} />
            <Maincard>
                <div className="grid grid-cols-3 w-full gap-7">
                    <TrendCard
                        title="Total Museums"
                        amount={statistic?.totalMuseum?.value || 0}
                        icon={<Bank />}
                        percent={
                            statistic?.totalMuseum?.percentageChange || 0
                        }
                    />
                    <TrendCard
                        title="New Museums"
                        amount={statistic?.newMuseum?.value || 0}
                        icon={<Bank />}
                        percent={statistic?.newMuseum?.percentageChange || 0}
                    />
                </div>
                <Innercard className="pt-0">
                    <MuseumInfo searchParams={searchParams} />
                </Innercard>
            </Maincard>
        </>
    );
}
