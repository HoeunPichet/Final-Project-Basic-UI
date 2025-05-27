import Maincard from '@/components/feature/card/main-card';
import { Breadcrumb } from '@/components/layout/breadcrumb'
import React, { JSX } from 'react'

export default function VisitorPage(): JSX.Element {
    const breadcrumbs = ["Home", "Visitor"];

    return (
        <>
            <Breadcrumb main="User Engagement" items={breadcrumbs} />
            <Maincard>
                <div>Visitor Page</div>
            </Maincard>
        </>
    )
}
