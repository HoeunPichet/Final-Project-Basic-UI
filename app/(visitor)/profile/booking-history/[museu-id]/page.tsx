import { PageProps } from "@/types/response";
import { DetailsBooking } from "../../_components/detail-museum";

export default function BookingHistoryDetailPage({ searchParams }: PageProps) {
    console.log(searchParams);

    return (
        <>
            <DetailsBooking />
        </>
    )
}
