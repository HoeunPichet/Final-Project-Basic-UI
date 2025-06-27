import Maincard from '@/components/feature/card/main-card';
import { Breadcrumb } from '@/components/layout/breadcrumb'
import React from 'react'
import { TicketChart } from './_components/chart-ticket';
import { TicketTable } from './_components/ticket-table';
import PriceSlot from './_components/price-slot';
import { QRCode } from './_components/qr-code';
import Approval from '@/components/feature/admin-approval/approval';
import { getSession } from '@/utils/session';

export default async function TicketPage({ searchParams }: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {

    const breadcrumbs = ["Home", "Ticket"];
   const session = await getSession();
       if (session && !session.isApproved) {
           return (<Approval />);
       }
    return (
        <>
            <Breadcrumb main="Tour Management" items={breadcrumbs} />
            <Maincard>
                <TicketChart />
                <div className="grid grid-cols-3 w-full gap-7">
                    <PriceSlot />
                    <QRCode />
                </div>
                <TicketTable searchParams={searchParams} />
            </Maincard>
        </>
    )
}
