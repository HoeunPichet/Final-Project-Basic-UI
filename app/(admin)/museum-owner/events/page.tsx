import Innercard from '@/components/feature/card/inner-card';
import Maincard from '@/components/feature/card/main-card';
import { Breadcrumb } from '@/components/layout/breadcrumb'
import React, { JSX } from 'react'

export default function EventsPage(): JSX.Element {
    const breadcrumbs = ["Home", "Events"];

    return (
        <>
            <Breadcrumb main="Musuem Management" items={breadcrumbs} />
            <Maincard>
                <Innercard>

                </Innercard>
                <div>Events Page</div>
            </Maincard>
        </>
    )
}
