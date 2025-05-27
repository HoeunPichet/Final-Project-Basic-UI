import Maincard from '@/components/feature/card/main-card';
import { Breadcrumb } from '@/components/layout/breadcrumb'
import React, { JSX } from 'react'

export default function OverviewPage(): JSX.Element {
    const breadcrumbs = ["Home", "Overview"];

    return (
        <>
            <Breadcrumb main="Dashboard" items={breadcrumbs} />
            <Maincard>
                <div>Overview Page</div>
            </Maincard>
        </>
    )
}
