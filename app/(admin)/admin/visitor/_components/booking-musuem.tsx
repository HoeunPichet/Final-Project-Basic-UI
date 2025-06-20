import { EmptyTable } from "@/components/feature/fallback/empty-table";
import Pagination from "@/components/feature/lib/pagination";
import { Showing } from "@/components/feature/lib/showing";
import { ApiResponse, PageProps, PaginationProps } from "@/types/response";
import { VisitorBookingProps } from "@/types/visitor";
import { apiRequest } from "@/utils/api";
import { formatDate } from "@/utils/format";

type BookingComponentProps = {
    items: VisitorBookingProps[],
    pagination: PaginationProps
}

export const BookingMuseum: React.FC<PageProps & { visitorId: string }> = async ({ searchParams, visitorId }) => {
    const resolveSearchParams = await searchParams;
    const page = resolveSearchParams?.page || '1';
    const search = resolveSearchParams?.search || '';
    const show = resolveSearchParams?.show || '10';

    const response = await apiRequest<ApiResponse<BookingComponentProps>>(`/visitors/${visitorId}/booking?page=${page}&size=${show}&search=${search}`);
    const bookings = response?.payload?.items || [];
    const paging = response?.payload?.pagination;

    return (
        <>
            <table>
                <thead>
                    <tr>
                        <th>NO</th>
                        <th className="text-left">MUSEUM NAME</th>
                        <th>TICKET TYPE</th>
                        <th>BOOKING TYPE</th>
                        <th>BOOKING DATE</th>
                    </tr>
                </thead>
                <tbody>
                    {bookings && bookings.length > 0 && bookings.map((item, index) => (
                        <tr key={index}>
                            <td className="text-center">{paging
                                ? (paging.currentPage -
                                    1) *
                                paging.pageSize +
                                index +
                                1
                                : index + 1}</td>
                            <td className="inline-flex h-full items-center gap-2">{item?.museumName || "N/A"}</td>
                            <td className="text-center">{item?.ticketType || "N/A"}</td>
                            <td className="text-center">{item?.bookingType || "N/A"}</td>
                            <td className="text-center">{formatDate(item?.bookingDate || "") || "N/A"}</td>
                        </tr>
                    ))}
                    {(!bookings || bookings.length == 0) && <EmptyTable colspan={5} />}
                </tbody>
            </table>
            <div className="flex w-full justify-between items-center gap-5 pt-5 border-t border-grey-100">
                <Pagination paging={paging} />
                <Showing />
            </div>
        </>
    );
}
