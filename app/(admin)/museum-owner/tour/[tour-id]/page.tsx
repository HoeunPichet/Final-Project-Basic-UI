import Innercard from '@/components/feature/card/inner-card';
import Maincard from '@/components/feature/card/main-card';
import { Breadcrumb } from '@/components/layout/breadcrumb'
import React from 'react'
import { TourInfo } from '../_components/tour-info';
import { VisitorInfo } from '../_components/visitor-info';
import { BookingInfo } from '../_components/booking-info';
import { GuideTable } from '../_components/guide-table';
import { ApiResponse, PageProps } from '@/types/response';
import { apiRequest } from '@/utils/api';
import { TourProps } from '@/types/tour';

export default async function TourDetailPage({
    params,
}: PageProps) {
    const breadcrumbs = ["Home", "Tour", "Detail"];

    const param = await params;
    const tourId = (param?.["tour-id"] as string) || "";
    const response = await apiRequest<ApiResponse<TourProps>>(`/tours/${tourId}`);
    const tour = response?.payload || null;
    const status = response?.payload?.status || "";

    return (
        <>
            <Breadcrumb main="Tour Management" items={breadcrumbs} />
            <Maincard>
                <Innercard className="gap-5">
                    <h6 className="text-s1 text-grey-900">Information</h6>
                    <TourInfo tour={tour} status={status} />
                    <VisitorInfo tour={tour} />
                    <BookingInfo tour={tour} />
                </Innercard>
                {status != "REQUEST" &&
                    <Innercard>
                        <GuideTable tour={tour} />
                    </Innercard>
                }
            </Maincard>
        </>
    )
}
