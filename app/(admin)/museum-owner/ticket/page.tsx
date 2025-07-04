import Maincard from '@/components/feature/card/main-card';
import { Breadcrumb } from '@/components/layout/breadcrumb'
import React from 'react'
import { TicketChart } from './_components/chart-ticket';
import { TicketTable } from './_components/ticket-table';
import PriceSlot from './_components/price-slot';
import { QRCode } from './_components/qr-code';
import Approval from '@/components/feature/admin-approval/approval';
import { ProfileMuseumProps } from '@/types/profile-museum';
import { ApiResponse } from '@/types/response';
import { apiRequest } from '@/utils/api';

export default async function TicketPage({ searchParams }: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const responseProfile = await apiRequest<ApiResponse<ProfileMuseumProps>>(`/profile/museum-owner`, {
        fetchOptions: {
            next: {
                tags: ["profile-museum"]
            }
        }
    })
    const profile = responseProfile?.payload || null;
    const breadcrumbs = ["Home", "Ticket"];
    if (profile && !profile.isApproved) {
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
