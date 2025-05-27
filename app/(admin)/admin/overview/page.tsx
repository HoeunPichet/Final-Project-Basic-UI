// import Innercard from '@/components/feature/card/inner-card';
import Maincard from '@/components/feature/card/main-card';
import TrendCard from '@/components/feature/card/trend-card';
import { Breadcrumb } from '@/components/layout/breadcrumb'
import { Bank, Profile2User, Ticket } from 'iconsax-reactjs';
import React, { JSX } from 'react'
import { ChartOverview } from './_components/chart-overview';

export default function OverviewPage(): JSX.Element {
    const breadcrumbs = ["Home", "Overview"];

    return (
        <>
            <Breadcrumb main="Dashboard" items={breadcrumbs} />
            <Maincard>
                <div className="grid w-full grid-cols-3 gap-7">
                    <TrendCard title="Total Followers" amount={1563} icon={<Profile2User />} percent={15} />
                    <TrendCard title="New Followers" amount={48} icon={<Bank />} percent={-10} />
                    <TrendCard title="New Bookings" amount={15} icon={<Ticket />} percent={23.5} />
                </div>
                <div className="grid grid-cols-2 gap-7">
                    <ChartOverview />
                    <ChartOverview />
                </div>
            </Maincard>
        </>
    )
}
