// import Innercard from '@/components/feature/card/inner-card';
import Maincard from '@/components/feature/card/main-card';
import TrendCard from '@/components/feature/card/trend-card';
import { Breadcrumb } from '@/components/layout/breadcrumb'
import { Profile2User, Ticket } from 'iconsax-reactjs';
import React from 'react'
import { ChartOverview } from './_components/chart-overview';
import { ChartArea } from 'lucide-react';
import Link from 'next/link';
import Innercard from '@/components/feature/card/inner-card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { apiRequest } from '@/utils/api';
import { ApiResponse } from '@/types/response';
import { OverviewProps } from '@/types/overview';


export default async function OverviewPage() {
    const breadcrumbs = ["Home", "Overview"];
    const response = await apiRequest<ApiResponse<OverviewProps>>(`/favorites/stat`);
    const overviews = response?.payload || null;
    console.log("overview" , overviews)
    return (
        <>
            <Breadcrumb main="Dashboard" items={breadcrumbs} />
            <Maincard>
                <div className="grid w-full grid-cols-3 gap-7">
                    <TrendCard title="Total Followers" amount={overviews?.totalFollowers?.value || 0} icon={<Profile2User />} percent={overviews?.totalFollowers?.percentageChange || 0} />
                    <TrendCard title="New Followers" amount={overviews?.newFollowers?.value || 0} icon={<Profile2User />} percent={overviews?.newFollowers?.percentageChange || 0} />
                    <TrendCard title="New Bookings" amount={overviews?.newBooking?.value || 0} icon={<Ticket />} percent={overviews?.newBooking?.percentageChange || 0} />
                </div>

                {/* Chart */}
                <ChartOverview />

                {/* Top Visitor Table */}
                <Innercard>
                    <div className="mb-5 flex items-center justify-between">
                        <div className="flex gap-2">
                            <ChartArea size={20} className="stroke-grey-200 stroke-2" />
                            <h6 className="text-s2 text-grey-900">Top Visitors</h6>
                        </div>
                        <Link href={"/museum-owner/visitor"}>
                            <Button size={'sm'}>View all</Button>
                        </Link>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>NO</th>
                                <th className="text-left">VISITOR NAME</th>
                                <th className="text-left">EMAIL</th>
                                <th>GENDER</th>
                                <th>CONTACT NUMBER</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Array.from({ length: 5 }, (_, index) => (
                                <tr key={index}>
                                    <td>{index + 1}</td>
                                    <td className="inline-flex h-full items-center gap-2">
                                        <Image
                                            src={"/profile/man.webp"}
                                            className="w-8 h-8 rounded-full object-cover border-2 border-grey-100"
                                            width={25}
                                            height={25}
                                            alt="Picture"
                                        />
                                        <span className="text-p1">Bunath</span>
                                    </td>
                                    <td>bunnath{index + 1}@gmail.com</td>
                                    <td className="text-center">Male</td>
                                    <td className="text-center">097 435 2334</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Innercard>
            </Maincard>
        </>
    )
}
