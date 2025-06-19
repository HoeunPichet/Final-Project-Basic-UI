import Innercard from "@/components/feature/card/inner-card";
import Maincard from "@/components/feature/card/main-card";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { JSX } from "react";
import { AddZoneForm } from "../_components/add-zone";
import { apiRequest } from "@/utils/api";
import { ApiResponse } from "@/types/response";
import { ZoneCategoryProps } from "@/types/zone";


export default async function CreateZonePage(): Promise<JSX.Element> {
    const breadcrumbs = ["Home", "Zone", "Create"];

    const responseCategory = await apiRequest<ApiResponse<ZoneCategoryProps[]>>("/zones/zone-category");
    const category = responseCategory?.payload || [];

    return (
        <>
            <Breadcrumb main="Museum Management" items={breadcrumbs} />
            <Maincard>
                <Innercard>
                    <AddZoneForm category={category} />
                </Innercard>
            </Maincard>
        </>
    );
}
