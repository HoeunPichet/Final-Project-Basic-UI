import Maincard from '@/components/feature/card/main-card';
import { Breadcrumb } from '@/components/layout/breadcrumb'
import React, { JSX } from 'react'

export default function MusuemPage(): JSX.Element {
    const breadcrumbs = ["Home", "Musuem"];

    return (
        <>
            <Breadcrumb main="Musuem Management" items={breadcrumbs} />
            <Maincard>
                <div>Musuem Page</div>
            </Maincard>
        </>
    )
}
