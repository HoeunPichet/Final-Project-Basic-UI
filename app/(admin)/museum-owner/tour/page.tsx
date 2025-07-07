import Innercard from '@/components/feature/card/inner-card';
import Maincard from '@/components/feature/card/main-card';
import { SearchTable } from '@/components/feature/input/search-table';
import { Breadcrumb } from '@/components/layout/breadcrumb'
import React, { Suspense } from 'react'
import { TourTabbar } from './_components/tour-tabbar';
import { UserTag } from 'iconsax-reactjs';
import { TourTable } from './_components/tour-table';
import { ApiResponse, PageProps } from '@/types/response';
import { TableSkeleton } from '@/components/feature/fallback/table-skeleton';
import Approval from '@/components/feature/admin-approval/approval';
import { apiRequest } from '@/utils/api';
import { ProfileMuseumProps } from '@/types/profile-museum';

export default async function TourPage({
    searchParams,
}: PageProps) {
    const resolveSearchParams = await searchParams;
    const page = resolveSearchParams?.page || '1';
    const show = resolveSearchParams?.show || '10';
    const search = resolveSearchParams?.search || '';
    const status = resolveSearchParams?.status || 'ALL';
    const suspenseKey = `${page}-${show}-${search}-${status}`;

    const breadcrumbs = ["Home", "Tour"];
    const responseProfile = await apiRequest<ApiResponse<ProfileMuseumProps>>(`/profile/museum-owner`, {
        fetchOptions: {
            next: {
                tags: ["profile-museum"]
            }
        }
    })
    const profile = responseProfile?.payload || null;
    if (profile && !profile.isApproved) {
        return (<Approval />);
    }
    return (
        <>
            <Breadcrumb main="Tour Management" items={breadcrumbs} />
            <Maincard>
                <Innercard className="pt-0">
                    <TourTabbar />
                    <div className="flex items-center justify-between w-full gap-5 my-5">
                        <div className="flex gap-2 items-center">
                            <UserTag size={24} className="[&>*]:stroke-primary-700" />
                            <h4 className="text-s1 text-grey-900">Tour</h4>
                        </div>
                        <SearchTable />
                    </div>
                    {/* Tour Lists */}
                    <Suspense key={suspenseKey} fallback={<TableSkeleton column={6} />}>
                        <TourTable searchParams={searchParams} />
                    </Suspense>
                </Innercard>
            </Maincard>
        </>
    )
}
