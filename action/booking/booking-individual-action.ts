"use server";
import { BookingDetailsResponseProps } from "@/types/booking";
import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { toast } from "sonner";
// Define the type for the login parameters
interface  bookingParams {
  ticketPrice : number,
  slotAmount: number,
  typeBooking:string;
  bookingDate:string;
  museumId:string;
  typeTicket:string;
}

export const bookingIndividualTicketAction = async ({ ticketPrice, slotAmount , bookingDate , typeBooking , museumId , typeTicket}: bookingParams) => {
    console.log("ticketPrice" , ticketPrice)
    console.log("slotAmount" , slotAmount)
    console.log("bookingDate" , bookingDate)
    console.log("typeBooking" , typeBooking)
    console.log("museumId" , museumId)
  try {
    if (!ticketPrice || !slotAmount || !bookingDate) {
      toast.error("ticketPrice and slotAmount and ticketPrice  are required");
    }

    const response = await apiRequest<ApiResponse<BookingDetailsResponseProps>>(
            `/bookings/${typeBooking}/${museumId}?ticketType=${typeTicket}`,
            {
                method: "POST",
                body: { ticketPrice: ticketPrice, slotAmount: slotAmount , bookingDate:bookingDate},
            }
        );
        return response;
    }
   catch (error) {
    toast.error(error instanceof Error ? error.message : "Booking  failed")
  }
 };