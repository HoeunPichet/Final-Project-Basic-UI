import Pagination from "@/components/feature/lib/pagination";
import Events from "@/components/feature/card/event";
import { ApiResponse, PaginationMode, PaginationProps } from "@/types/response";
import { ShowAmount } from "@/components/feature/lib/show-amount";
import { EventProps } from "@/types/events";
import { apiRequest } from "@/utils/api";

type EventComponentProps = {
    endpoint: string;
    mode?: PaginationMode;
};

type EventDataProps = {
    items: EventProps[];
    pagination: PaginationProps;
};

export const EventSection: React.FC<EventComponentProps> = async ({
    endpoint,
    mode,
}) => {
    const response = await apiRequest<ApiResponse<EventDataProps>>(endpoint);
    const events = response?.payload?.items || [];
    const paging = response?.payload?.pagination;

    return (
        <>
            <Events items={events} />
            <div className="flex items-center justify-between">
                <ShowAmount paging={paging} />
                <Pagination paging={paging} scroll={false} mode={mode} />
            </div>
        </>
    );
};
