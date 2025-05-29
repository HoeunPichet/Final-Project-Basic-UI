import Innercard from '@/components/feature/card/inner-card';
import Maincard from '@/components/feature/card/main-card';
import { Breadcrumb } from '@/components/layout/breadcrumb'
import React, { JSX } from 'react'
export default function TourPage(): JSX.Element {
    const breadcrumbs = ["Home", "Tour", "Confirm"];

    return (
        <>
            <Breadcrumb main="Tour Management" items={breadcrumbs} />
            <Maincard>
                <Innercard className="gap-5">
                </Innercard>
            </Maincard>
        </>
    )
}
