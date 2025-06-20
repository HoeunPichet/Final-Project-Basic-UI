import Maincard from "@/components/feature/card/main-card";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { MuseumRequest } from "../_components/museum-request";
import { MuseumApprove } from "../_components/museum-approve";
import { Museum } from "@/types/museum";
import { ApiResponse, PageProps } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { EventProps } from "@/types/events";
import { SchedulesProps } from "@/types/schedules";
import { TicketInfoProps } from "@/types/ticket";

export default async function MusuemDetailPage({
    params,
    searchParams,
}: PageProps) {
    const resolvedParams = await params;
    const resolvedSearchParams = await searchParams;

    const museumId = resolvedParams?.["museum-id"] || "";
    const currentStatus = (resolvedSearchParams?.status as string) || "request";

    const breadcrumbs = ["Home", "Museum", "Detail"];

    const response = await apiRequest<ApiResponse<Museum>>(
        `/museums/${museumId}`
    );
    const resonseEvent = await apiRequest<ApiResponse<{ items: EventProps[] }>>(
        `/events/museum/${museumId}/filter?page=1&size=2&event-status=LATEST`
    );
    const responseSchedule = await apiRequest<ApiResponse<SchedulesProps[]>>(
        `/museum/schedule/grouped/${museumId}`
    );

    const responseTicket = await apiRequest<ApiResponse<TicketInfoProps>>(
        `/tickets/${museumId}`
    );

    const museum = response?.payload || null;
    const events = resonseEvent?.payload?.items || [];
    const schedules = responseSchedule?.payload || [];
    const tickets = responseTicket?.payload || null;

    return (
        <>
            <Breadcrumb main="User Management" items={breadcrumbs} />
            <Maincard>
                {currentStatus == "request" && (
                    <MuseumRequest museum={museum} />
                )}
                {currentStatus == "approve" && (
                    <MuseumApprove
                        museum={museum}
                        events={events}
                        schedules={schedules || []}
                        tickets={tickets}
                    />
                )}
            </Maincard>
        </>
    );
}
