import Maincard from "@/components/feature/card/main-card";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { MuseumRequest } from "../_components/museum-request";
import { MuseumApprove } from "../_components/museum-approve";
import { Museum } from "@/types/museum";
import { ApiResponse, PageProps } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { EventProps } from "@/types/events";

export default async function MusuemDetailPage({
    params,
    searchParams,
}: PageProps) {
    const resolvedParams = await params;
    const resolvedSearchParams = await searchParams;

    const museumId = resolvedParams?.["museum-id"] || "";
    const currentStatus = (resolvedSearchParams?.status as string) || "request";

    const breadcrumbs = ["Home", "Museum", "Detail"];

    const response = await apiRequest<ApiResponse<Museum>>(`/museums/${museumId}`);
    const resonseEvent = await apiRequest<ApiResponse<EventProps[]>>(`/events/museum/${museumId}/filter?page=1&size=2&event-status=LATEST`)

    const museum = response?.payload || null;
    const events = resonseEvent?.payload || [];

    console.log(events)

    return (
        <>
            <Breadcrumb main="User Management" items={breadcrumbs} />
            <Maincard>
                {currentStatus == "request" && <MuseumRequest />}
                {currentStatus == "approve" && (
                    <MuseumApprove museum={museum} events={events} />
                )}
            </Maincard>
        </>
    );
}
