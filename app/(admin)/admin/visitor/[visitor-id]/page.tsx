import Innercard from '@/components/feature/card/inner-card';
import Maincard from '@/components/feature/card/main-card';
import TrendCard from '@/components/feature/card/trend-card';
import { SearchTable } from '@/components/feature/input/search-table';
import { Breadcrumb } from '@/components/layout/breadcrumb'
import { Bank, Ticket } from 'iconsax-reactjs';
import React, { JSX, Suspense } from 'react'
import { VisitorInfo } from '../_components/visitor-info';
import { ApiResponse, PageProps } from '@/types/response';
import { apiRequest } from '@/utils/api';
import { VisitorProps, VisitorStatisticProps } from '@/types/visitor';
import { BookingMuseum } from '../_components/booking-musuem';
import { TableSkeleton } from '@/components/feature/fallback/table-skeleton';

export default async function VisitorPage({ params, searchParams }: PageProps): Promise<JSX.Element> {
    const breadcrumbs = ["Home", "Visitor"];
    const param = await params;
    const resolveSearchParams = await searchParams;

    const visitorId = param?.["visitor-id"] || "";
    const page = resolveSearchParams?.page || '1';
    const search = resolveSearchParams?.search || '';
    const show = resolveSearchParams?.show || '10';

    const suspenseKey = `${page}-${search}-${show}`;

    const responseVisitor = await apiRequest<ApiResponse<VisitorProps>>(`/visitors/${visitorId}`);
    const visitor = responseVisitor?.payload || null;

    const responseBooking = await apiRequest<ApiResponse<VisitorStatisticProps>>(`/visitors/${visitorId}/booking/total`);
    const booking = responseBooking?.payload || null;

    return (
        <>
            <Breadcrumb main="User Management" items={breadcrumbs} />
            <Maincard>
                <div className="grid w-full grid-cols-3 gap-7">
                    <Innercard className="col-span-2">
                        <VisitorInfo visitor={visitor} />
                    </Innercard>
                    <div className="grid gap-7">
                        <TrendCard title="Total Tickets" amount={booking?.totalTicket || 0} icon={<Ticket />} percent={booking?.compareLastMonthTicket || 0} />
                        <TrendCard title="Total Bookings" amount={booking?.totalBooking || 0} icon={<Ticket />} percent={booking?.compareLastMonthBooking || 0} />
                    </div>
                </div>

                <Innercard className="space-y-5">
                    <div className="flex items-center justify-between w-full gap-5">
                        <div className="flex gap-2 items-center">
                            <Bank size={24} className="[&>*]:stroke-primary-700" />
                            <h4 className="text-s1 text-grey-900">Booked Musueum</h4>
                        </div>
                        <SearchTable />
                    </div>
                    <Suspense key={suspenseKey} fallback={<TableSkeleton column={5} />}>
                        <BookingMuseum searchParams={searchParams} visitorId={visitorId} />
                    </Suspense>
                </Innercard>
            </Maincard>
        </>
    )
}
