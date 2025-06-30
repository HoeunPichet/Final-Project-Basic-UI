import Innercard from "@/components/feature/card/inner-card";
import { SearchTable } from "@/components/feature/input/search-table";
import Pagination from "@/components/feature/lib/pagination";
import { Showing } from "@/components/feature/lib/showing";
import { Ticket } from "iconsax-reactjs";
import Image from "next/image";
import {ApiResponse, PageProps, PaginationProps} from "@/types/response";
import {apiRequest} from "@/utils/api";
import { formatDate } from "@/utils/format";

type TicketProps = {
    bookingId: string;
    visitorName: string;
    totalPrice: string;
    ticketType: string;
    ticketStatus: string;
    bookingDate: string;
    expiredDate: string;
}

type TicketComponentProps = {
    items: TicketProps[];
    pagination: PaginationProps;
}

export const TicketTable: React.FC<PageProps> = async ({ searchParams }) => {

    const resolvedParams = await searchParams;
    const page = resolvedParams?.page || 1;
    const size = resolvedParams?.show || 10;
    const searchQuery = resolvedParams?.search || "";

    const responseTickets = await apiRequest<ApiResponse<TicketComponentProps>>(
        `/bookings/filter?search=${searchQuery}&page=${page}&size=${size}`
    );

    const ticketsData = responseTickets?.payload?.items;
    const paging = responseTickets?.payload?.pagination;

    console.log("tickets:", ticketsData);

    return (
        <Innercard>
            <div className="mb-5 flex items-center justify-between">
                <div className="flex gap-2 items-center">
                    <Ticket
                        size={24}
                        className="[&>*]:stroke-primary-700"
                    />
                    <h4 className="text-s1 text-grey-900">Ticket Information</h4>
                </div>
                <SearchTable />
            </div>
            <table>
                <thead>
                    <tr>
                        <th>NO</th>
                        <th className="text-left">VISITOR NAME</th>
                        <th>TICKET PRICE</th>
                        <th>TICKET TYPE</th>
                        <th>TICKET STATUS</th>
                        <th>BOOKING DATE</th>
                        <th>EXPIRED DATE</th>
                    </tr>
                </thead>
                <tbody>
                    {ticketsData && ticketsData.map((item, index) => (
                        <tr key={index}>
                            <td className="text-center">{((+page - 1) * +size) + index + 1}</td>
                            <td className="inline-flex h-full items-center gap-2">
                                <Image
                                    src={"/profile/default.jpg"}
                                    className="w-8 h-8 rounded-full object-cover border-2 border-grey-100"
                                    width={25}
                                    height={25}
                                    alt="Picture"
                                />
                                <span className="text-p1">{item.visitorName}</span>
                            </td>
                            <td className="text-center">{item.totalPrice}</td>
                            <td className="text-center">{item?.ticketType ?? "N/A"}</td>
                            <td className="text-center text-primary-700">{item.ticketStatus}</td>
                            <td className="text-center">{formatDate(new Date(item?.bookingDate) || "N/A") || ""}</td>
                            <td className="text-center">{formatDate(new Date(item?.expiredDate)) || "N/A"}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <div className="flex w-full justify-between items-center gap-5 pt-5 border-t border-grey-100">
                <Pagination paging={paging} scroll={false} />
                <Showing />
            </div>
        </Innercard>
    );
}
