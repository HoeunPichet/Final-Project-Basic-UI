import Innercard from "@/components/feature/card/inner-card";
import Maincard from "@/components/feature/card/main-card";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { JSX } from "react";

export default function CreateEventPage(): JSX.Element {
    const breadcrumbs = ["Home", "Events", "Create"];

    return (
        <>
            <Breadcrumb main="Musuem Management" items={breadcrumbs} />
            <Maincard>
                <Innercard>
                    
                </Innercard>
            </Maincard>
        </>
    )
}
