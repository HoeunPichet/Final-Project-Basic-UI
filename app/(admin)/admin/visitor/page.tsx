import Innercard from "@/components/feature/card/inner-card";
import Maincard from "@/components/feature/card/main-card";
import TrendCard from "@/components/feature/card/trend-card";
import { SmartImage } from "@/components/feature/fallback/smart-image";
import { SearchTable } from "@/components/feature/input/search-table";
import Pagination from "@/components/feature/lib/pagination";
import { Showing } from "@/components/feature/lib/showing";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { OverviewAdminProps } from "@/types/overview";
import { ApiResponse, PageProps, PaginatedPayload, } from "@/types/response";
import { VisitorProps } from "@/types/visitor";
import { apiRequest } from "@/utils/api";
import { InfoCircle, Profile2User, Ticket } from "iconsax-reactjs";
import Link from "next/link";
import React, { JSX } from "react";

export default async function VisitorPage({ searchParams }: PageProps): Promise<JSX.Element> {
    const breadcrumbs = ["Home", "Visitor"];

    const params = await searchParams;
    const page = (params?.page) || "1";
    const pageSize = (params?.show) || "10";
    const searchQuery = params?.search || "";

    const endpoint = `/visitors/admin/filter?search=${searchQuery}&page=${page}&size=${pageSize}`;

    const responseVisitorBooking = await apiRequest<
        ApiResponse<PaginatedPayload<VisitorProps>>
    >(endpoint);

    const VisitorBooking = responseVisitorBooking?.payload?.items || [];
    const pagination = responseVisitorBooking?.payload?.pagination;

    const responseVisitorStats = await apiRequest<ApiResponse<OverviewAdminProps>>("/visitors/admin/stat");
    const visitorstats = responseVisitorStats?.payload || null;

    return (
        <>
            <Breadcrumb main="User Management" items={breadcrumbs} />
            <Maincard>
                <div className="grid w-full grid-cols-3 gap-7">
                    <TrendCard
                        title="New Visitors"
                        amount={visitorstats?.newVisitors?.value || 0}
                        icon={<Profile2User />}
                        percent={
                            visitorstats?.newVisitors?.percentageChange || 0
                        }
                    />
                    <TrendCard
                        title="Total Visitors"
                        amount={visitorstats?.totalVisitors?.value || 0}
                        icon={<Profile2User />}
                        percent={
                            visitorstats?.totalVisitors?.percentageChange || 0
                        }
                    />
                    <TrendCard
                        title="Total Bookings"
                        amount={visitorstats?.newBooking?.value || 0}
                        icon={<Ticket />}
                        percent={
                            visitorstats?.newBooking?.percentageChange || 0
                        }
                    />
                </div>

                <Innercard className="space-y-5">
                    <div className="flex items-center justify-between w-full gap-5">
                        <div className="flex gap-2 items-center">
                            <Profile2User
                                size={24}
                                className="[&>*]:stroke-primary-700"
                            />
                            <h4 className="text-s1 text-grey-900">Visitor</h4>
                        </div>
                        <SearchTable />
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>NO</th>
                                <th className="text-left">NAME</th>
                                <th className="text-left">EMAIL</th>
                                <th>TOTAL BOOKINGS</th>
                                <th>TOTAL TICKETS</th>
                                <th>ACTIONS</th>
                            </tr>
                        </thead>
                        <tbody>
                            {VisitorBooking.length > 0 ? (
                                VisitorBooking.map((visitor, index) => (
                                    <tr key={visitor.visitorId}>
                                        <td className="text-center">
                                            {pagination
                                                ? (pagination.currentPage -
                                                    1) *
                                                pagination.pageSize +
                                                index +
                                                1
                                                : index + 1}
                                        </td>
                                        <td className="inline-flex h-full items-center gap-2">
                                            <div className="w-8 h-8">
                                                <SmartImage
                                                    src={visitor?.profileImageLink || ""}
                                                    fallbackSrc="/profile/default.jpg"
                                                    className="w-full h-full rounded-full object-cover border-2 border-grey-100"
                                                    width={25}
                                                    height={25}
                                                    alt={
                                                        visitor?.fullName ||
                                                        "Visitor"
                                                    }
                                                />
                                            </div>
                                            <span className="text-p1">
                                                {visitor?.fullName || "N/A"}
                                            </span>
                                        </td>
                                        <td>{visitor?.appUserRegister?.email || "N/A"}</td>
                                        <td className="text-center">
                                            {visitor?.totalBookings || 0}
                                        </td>
                                        <td className="text-center">
                                            {visitor?.totalTickets || 0}
                                        </td>
                                        <td className="text-center">
                                            <Link
                                                href={`/admin/visitor/${visitor?.visitorId}`}
                                                className="mx-auto flex w-fit"
                                            >
                                                <InfoCircle
                                                    size={24}
                                                    className="[&>*]:stroke-primary-700"
                                                />
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="text-center py-4"
                                    >
                                        No visitors found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                    <div className="flex w-full justify-between items-center gap-5 pt-5 border-t border-grey-100">
                        <Pagination paging={pagination} />
                        <Showing />
                    </div>
                </Innercard>
            </Maincard>
        </>
    );
}
