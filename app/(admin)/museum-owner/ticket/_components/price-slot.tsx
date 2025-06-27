import Innercard from "@/components/feature/card/inner-card";
import { Paypal, Ticket } from "iconsax-reactjs";
import { EditTicket } from "./edit-ticket";
import {apiRequest} from "@/utils/api";
import {ApiResponse} from "@/types/response";
import {TicketInfoProps} from "@/types/ticket";

export default async function PriceSlot() {
    const responseTicket = await apiRequest<ApiResponse<TicketInfoProps>>(`/tickets`);
    const tickets = responseTicket?.payload || null;
    console.log("tickets", tickets);

    return (
        <Innercard className="gap-5">
            <h6 className="text-s1 text-grey-900">Pricing Slots and Price</h6>
            <p className="text-p2 text-grey-600">Note Pricing Slots</p>
            <div className="rounded-md p-3 bg-grey-50 flex items-center w-full gap-3">
                <Ticket size={24} className="[&>*]:stroke-grey-900" />
                <dl className="flex gap-1">
                    <dt className="text-p1 text-grey-900">Ticket Types:</dt>
                    <dd className="text-p1 text-grey-600">Local / Foreigner</dd>
                </dl>
            </div>
            <div className="rounded-md p-3 bg-grey-50 flex items-center w-full gap-3">
                <Paypal size={24} className="[&>*]:stroke-grey-900" />
                <dl className="flex gap-1">
                    <dt className="text-p1 text-grey-900">Payment:</dt>
                    <dd className="text-p1 text-grey-600">Online only on this site </dd>
                </dl>
            </div>
            <p className="text-p2 text-grey-600">Ticket Price</p>
            <div className="grid grid-cols-2 gap-5">
                <dl className="rounded-md bg-grey-50 p-3 flex flex-col gap-2">
                    <dt className="text-p2 text-grey-900">Local</dt>
                    <dd className="text-p1 text-grey-900">{tickets?.localPrice ? `${tickets.localPrice * 4000} riels / $${tickets.localPrice}` : "N/A"}</dd>
                </dl>
                <dl className="rounded-md bg-grey-50 p-3 flex flex-col gap-2">
                    <dt className="text-p2 text-grey-900">Foreigner</dt>
                    <dd className="text-p1 text-grey-900">{tickets?.foreignPrice ? `${tickets.foreignPrice * 4000} riels / $${tickets.foreignPrice}` : "N/A"}</dd>
                </dl>
            </div>
            <p className="text-p2 text-grey-600">Ticket Slots</p>
            <div className="grid grid-cols-2 gap-5">
                <dl className="rounded-md bg-grey-50 p-3 flex flex-col gap-2">
                    <dt className="text-p2 text-grey-900">Total Slots</dt>
                    <dd className="text-p1 text-grey-900">{tickets?.totalSlot || "N/A"}</dd>
                </dl>
            </div>
            <div className="flex w-full justify-end">
                <EditTicket foreignPrice={tickets?.foreignPrice || 0} localPrice={tickets?.localPrice || 0} totalSlot={tickets?.totalSlot || 0} />
            </div>

        </Innercard>
    );
}
