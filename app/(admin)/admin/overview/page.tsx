// import Innercard from '@/components/feature/card/inner-card';
import Maincard from '@/components/feature/card/main-card';
import TrendCard from '@/components/feature/card/trend-card';
import { Breadcrumb } from '@/components/layout/breadcrumb'
import { InfoCircle, Profile2User, Ticket } from 'iconsax-reactjs';
import React from 'react'
import { ChartOverview } from './_components/chart-overview';
import { ChartArea } from 'lucide-react';
import Link from 'next/link';
import Innercard from '@/components/feature/card/inner-card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { apiRequest } from '@/utils/api';
import { ApiResponse, PageProps } from '@/types/response';
import { OverviewAdminMuseum, OverviewAdminProps } from "@/types/overview";
import { VisitorProps } from '@/types/visitor-chart';
import { MuseumProps } from '@/types/museum-chart';
import { TopVisitor} from '@/types/booking';

export default async function OverviewPage({ searchParams }: PageProps) {
    const breadcrumbs = ["Home", "Overview"];

    const resolvedSearchParams = await searchParams;

    const yearVisitor = resolvedSearchParams?.sort || "";
    const yearMuseum = resolvedSearchParams?.booking || "";

    console.log("year" + yearVisitor)

    const responseVisitor = await apiRequest<ApiResponse<OverviewAdminProps>>("/visitors/admin/stat");
    const responseChartVisitor = await apiRequest<ApiResponse<VisitorProps[]>>(`/chart/visitor?yearFilter=${yearVisitor}`);
    const responseChartMuseum = await apiRequest<ApiResponse<MuseumProps>>(`/chart/museum?yearFilter=${yearMuseum}`);
    const responseMusuem = await apiRequest<ApiResponse<OverviewAdminMuseum>>("/museums/stat");
    const responseTopVisitor = await apiRequest<ApiResponse<TopVisitor>>(`/visitors/booking/filter?page=1&size=5`);
    const statisVisitor = responseVisitor?.payload || null;
    const statisMuseum = responseMusuem?.payload || null;
    const visitors = responseChartVisitor?.payload || [];
    const museums = responseChartMuseum?.payload || null;
    const topVisitors = responseTopVisitor?.payload?.items || [];

    return (
        <>
            <Breadcrumb main="Dashboard" items={breadcrumbs} />
            <Maincard>
                <div className="grid w-full grid-cols-3 gap-7">
                    <TrendCard
                        title="New Visitor"
                        amount={statisVisitor?.newVisitors?.value || 0}
                        icon={<Profile2User />}
                        percent={
                            statisVisitor?.newVisitors?.percentageChange || 0
                        }
                    />
                    <TrendCard
                        title="New Museums"
                        amount={statisMuseum?.newMuseum?.value || 0}
                        icon={<Profile2User />}
                        percent={statisMuseum?.newMuseum?.percentageChange || 0}
                    />
                    <TrendCard
                        title="New Bookings"
                        amount={statisVisitor?.newBooking?.value || 0}
                        icon={<Ticket />}
                        percent={
                            statisVisitor?.newBooking?.percentageChange || 0
                        }
                    />
                </div>

                {/* Chart */}
                <ChartOverview
                    visitorData={visitors || []}
                    museumData={museums}
                />

                {/* Top Visitor Table */}
                <Innercard>
                    <div className="mb-5 flex items-center justify-between">
                        <div className="flex gap-2">
                            <ChartArea
                                size={20}
                                className="stroke-grey-200 stroke-2"
                            />
                            <h6 className="text-s2 text-grey-900">
                                Top Visitors
                            </h6>
                        </div>
                        <Link href={"/admin/visitor"}>
                            <Button size={"sm"}>View all</Button>
                        </Link>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th className="text-left">NAME</th>
                                <th className="text-left">EMAIL</th>
                                <th>TOTAL BOOKINGS</th>
                                <th>TOTAL TICKETS</th>
                                <th>ACTIONS</th>
                            </tr>
                        </thead>
                        <tbody>
                            {topVisitors.slice(0, 5).map((visitor, index) => (
                                <tr key={index}>
                                    <td className="inline-flex h-full items-center gap-2">
                                        <Image
                                            src={"/profile/man.webp"}
                                            className="w-8 h-8 rounded-full object-cover border-2 border-grey-100"
                                            width={25}
                                            height={25}
                                            alt="Picture"
                                        />
                                        <span className="text-p1">
                                            {visitor.fullName}
                                        </span>
                                    </td>
                                    <td>{visitor.email}</td>
                                    <td className="text-center">
                                        {visitor.totalBookings}
                                    </td>
                                    <td className="text-center">{visitor.totalTickets}</td>
                                    <td className="text-center">
                                        <Link
                                            href={`/admin/visitor/${index + 1}`}
                                            className="mx-auto flex w-fit"
                                        >
                                            <InfoCircle
                                                size={24}
                                                className="[&>*]:stroke-primary-700"
                                            />
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Innercard>
            </Maincard>
        </>
    );
}
