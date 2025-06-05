import { AnimatedSection } from "@/components/feature/animation/animation-section";
import MuseumEventCarousel from "@/components/feature/slider/museum-event";
import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { FC } from "react";

type MuseumEventsProps = {
    eventId: string;
    museum: {
        name: string;
        address: string;
    };
    title: string;
    subTitle: string;
    content: string;
    startDate: string;
    endDate: string;
    imageLinks?: { images: Array<string> };
}

export const MuseumEventGroup: FC = async () => {
    const response = await apiRequest<ApiResponse<{ items: MuseumEventsProps[] }>>(`/events/filter?page=1&size=5&event-status=ONGOING`);
    const events = response?.payload?.items || [];
    console.log(events);

    return (
        <>
            <AnimatedSection className="grid" animation="fade-up" duration={1000}>
                <MuseumEventCarousel events={events} />
            </AnimatedSection>
        </>
    );
}
