import { auth } from "@/auth";
import Innercard from "@/components/feature/card/inner-card";
import Maincard from "@/components/feature/card/main-card";
import TrendCard from "@/components/feature/card/trend-card";
import { SearchTable } from "@/components/feature/input/search-table";
import Pagination from "@/components/feature/lib/pagination";
import { Showing } from "@/components/feature/lib/showing";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { InfoCircle, Profile2User, Ticket } from "iconsax-reactjs";
import Image from "next/image";
import Link from "next/link";
import React, { JSX } from "react";
declare module "next-auth" {
    interface User {
        payload?: {
            token?: string;
        };
    }
}

export default async function VisitorPage({
    searchParams,
}: {
    searchParams: { page?: string; show?: string; search?: string };
}): Promise<JSX.Element> {
    const breadcrumbs = ["Home", "Visitor"];
    let visitors: any[] = [];
    let pagination = {
        totalItems: 0,
        totalPages: 1,
        currentPage: 1,
        pageSize: 10,
    };
    const session = await auth();
    // console.log("Session are:", session);
    const token = session?.user?.payload?.token;
    // console.log("The token is:", token);
    if (token) {
        try {
            const page =
                (searchParams?.page && parseInt(searchParams.page)) || 1;
            const pageSize =
                (searchParams?.show && parseInt(searchParams.show)) || 10;
            const searchQuery = searchParams?.search || "";
            const endpoint = searchQuery
                ? "http://34.143.146.124:9125/api/v1/visitors/booking/filter"
                : "http://34.143.146.124:9125/api/v1/visitors/booking";
            const res = await fetch(
                `${endpoint}?page=${page}&size=${pageSize}${
                    searchQuery
                        ? `&search=${encodeURIComponent(searchQuery)}`
                        : ""
                }`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );
            // console.log("API request URL:", `${endpoint}?page=${page}&size=${pageSize}${searchQuery ? `&search=${encodeURIComponent(searchQuery)}` : ""}`);
            // console.log("API status:", res.status);
            if (!res.ok) {
                throw new Error(`HTTP error! status: ${res.status}`);
            }
            const data = await res.json();
            // console.log("Fetched data:", data.payload.items);
            visitors = data.payload.items || [];
            pagination = data.payload.pagination || pagination;
        } catch (error) {
            console.log("Fetch Error:", error);
        }
    }
    //fetching for trendcard
    const res1 = await fetch(
        "http://34.143.146.124:9125/api/v1/visitors/admin/stat",
        {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "Application/json",
            },
        }
    );
    // console.log("The total data is :", res1)
    const data1 = await res1.json();
    // console.log(data1)
    const totalVisitors = data1.payload.totalVisitors;
    const newVisitors = data1.payload.newVisitors;
    const newBooking = data1.payload.newBooking;
    return (
        <>
            <Breadcrumb main="User Management" items={breadcrumbs} />
            <Maincard>
                <div className="grid w-full grid-cols-3 gap-7">
                    <TrendCard
                        title="New Visitors"
                        amount={newVisitors.value}
                        icon={<Profile2User />}
                        percent={newVisitors.percentageChange}
                    />
                    <TrendCard
                        title="Total Visitors"
                        amount={totalVisitors.value}
                        icon={<Profile2User />}
                        percent={totalVisitors.percentageChange}
                    />
                    <TrendCard
                        title="Total Bookings"
                        amount={newBooking.value}
                        icon={<Ticket />}
                        percent={newBooking.percentageChange}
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
                            {visitors.length > 0 ? (
                                visitors.map((visitor, index) => (
                                    <tr key={visitor.email || index}>
                                        <td className="text-center">
                                            {(pagination.currentPage - 1) *
                                                pagination.pageSize +
                                                index +
                                                1}
                                        </td>
                                        <td className="inline-flex h-full items-center gap-2">
                                            <Image
                                                src="/profile/man.webp"
                                                className="w-8 h-8 rounded-full object-cover border-2 border-grey-100"
                                                width={25}
                                                height={25}
                                                alt={
                                                    visitor.fullName ||
                                                    "Visitor"
                                                }
                                            />
                                            <span className="text-p1">
                                                {visitor.fullName || "N/A"}
                                            </span>
                                        </td>
                                        <td>{visitor.email || "N/A"}</td>
                                        <td className="text-center">
                                            {visitor.totalBookings || 0}
                                        </td>
                                        <td className="text-center">
                                            {visitor.totalTickets || 0}
                                        </td>
                                        <td className="text-center">
                                            <Link
                                                href={`/admin/visitor/booking/${
                                                    visitor.email || index
                                                }`}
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
