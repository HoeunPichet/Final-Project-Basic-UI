import Innercard from "@/components/feature/card/inner-card";
import Maincard from "@/components/feature/card/main-card";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { JSX } from "react";
import { EditEventForm } from "../../_components/edit-event";
import { ApiResponse, PageProps } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { EventProps } from "@/types/events";

export default async function UpdateEventPage({ params }: PageProps): Promise<JSX.Element> {
    const breadcrumbs = ["Home", "Events", "Update"];
    const param = await params;
    const eventId = param?.["event-id"] ?? "";

    const response = await apiRequest<ApiResponse<EventProps>>(`/events/${eventId}`);
    const event = response?.payload || null;

    return (
        <>
            <Breadcrumb main="Musuem Management" items={breadcrumbs} />
            <Maincard>
                <Innercard>
                    <EditEventForm event={event} />
                </Innercard>
            </Maincard>
        </>
    );
}
