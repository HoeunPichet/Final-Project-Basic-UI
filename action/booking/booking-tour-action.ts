"use server";
import { BookingDetailsResponseProps } from "@/types/booking";
import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { toast } from "sonner";
// Define the type for the login parameters
interface  bookingParams {
  slotAmount: number,
  bookingDate:string;
  museumId:string;
}

export const bookingTourTicketAction = async ({slotAmount , bookingDate  , museumId }: bookingParams) => {
  try {
    if (!slotAmount || !bookingDate) {
      toast.error("ticketPrice and slotAmount and ticketPrice  are required");
    }

    const response = await apiRequest<ApiResponse<BookingDetailsResponseProps>>(
            `/bookings/tour/${museumId}`,
            {
                method: "POST",
                body: { slotAmount: slotAmount , bookingDate:bookingDate},
            }
        );
        return response;
    }
   catch (error) {
    toast.error(error instanceof Error ? error.message : "Booking  failed")
  }
 };