"use server";
import { ValidationBookingProps } from "@/types/booking";
import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { toast } from "sonner";
// Define the type for the login parameters
interface  bookingParams {
  ticketPrice : string | number,
  slotAmount: number,
  typeBooking:string;
  bookingDate:string;
  museumId:string;
  typeTicket:string;
}

export const bookingIndividualTicketAction = async ({ ticketPrice, slotAmount , bookingDate , typeBooking , museumId , typeTicket}: bookingParams) => {
  try {
    if (!ticketPrice || !slotAmount || !bookingDate) {
      toast.error("ticketPrice and slotAmount and ticketPrice are required");
      return { success: false, message: "Missing required fields" };
    }

    const response = await apiRequest<ApiResponse<ValidationBookingProps>>(
            `/bookings/${typeBooking}/valiation/${museumId}?ticketType=${typeTicket}`,
            {
                method: "POST",
                body: { ticketPrice: ticketPrice, slotAmount: slotAmount , bookingDate:bookingDate},
            }
        );
        console.log("Validation API response:", response);
        return response;
    }
   catch (error) {
    toast.error(error instanceof Error ? error.message : "Booking  failed");
    return { success: false, message: error instanceof Error ? error.message : "Booking validation failed" };
  }
 };