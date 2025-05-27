import Maincard from '@/components/feature/card/main-card';
import { Breadcrumb } from '@/components/layout/breadcrumb'
import React, { JSX } from 'react'

export default function MusuemPage(): JSX.Element {
    const breadcrumbs = ["Home", "Museum"];

    return (
        <>
            <Breadcrumb main="User Engagement" items={breadcrumbs} />
            <Maincard>
                <div>Musuem Page</div>
            </Maincard>
        </>
    )
}
