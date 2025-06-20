import {ApiResponse, PageProps} from "@/types/response";
import {apiRequest} from "@/utils/api";
import {TicketSalesStatistic, MonthlyTicketTypeStat} from "@/app/(admin)/museum-owner/ticket/_components/types";
import {BookingStatistic} from "@/app/(admin)/museum-owner/ticket/_components/booking-statistic";

// const ticketData = [
//     { month: 'Jan', local: 320, foreigner: 180 },
//     { month: 'Feb', local: 240, foreigner: 330 },
//     { month: 'Mar', local: 160, foreigner: 80 },
//     { month: 'Apr', local: 320, foreigner: 410 },
//     { month: 'May', local: 80, foreigner: 400 },
//     { month: 'Jun', local: 320, foreigner: 330 },
//     { month: 'Jul', local: 320, foreigner: 180 },
//     { month: 'Aug', local: 240, foreigner: 330 },
//     { month: 'Sep', local: 160, foreigner: 80 },
//     { month: 'Oct', local: 320, foreigner: 410 },
//     { month: 'Nov', local: 80, foreigner: 400 },
//     { month: 'Dec', local: 320, foreigner: 330 }
// ];

export const TicketChart = async ({ searchParams }: PageProps) => {
    const resolvedParams = await searchParams;
    const yearFilter = resolvedParams?.year_filter || "THIS_YEAR";

    const responseBookingChart = await apiRequest<ApiResponse<MonthlyTicketTypeStat[]>>(
        `/chart/booking?yearFilter=${yearFilter}`,
    );
    const responseTicketStatistic = await apiRequest<ApiResponse<TicketSalesStatistic>>(
        '/tickets/stat'
    );

    const bookingChart = responseBookingChart?.payload;
    const ticketStatistic = responseTicketStatistic?.payload;

    console.log("bookingChart", bookingChart);
    console.log("ticketStatistic:", ticketStatistic);

    return (
        <BookingStatistic
            monthlyTicketData={bookingChart ?? []}
            overallTicketData={ticketStatistic ?? {
                totalSales: { value: 0, percentageChange: 0 },
                totalTicket: { value: 0, percentageChange: 0 }
            }}
        />
    )
}
