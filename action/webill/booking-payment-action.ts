/* eslint-disable @typescript-eslint/no-unused-vars */
"use server";
import { PaymentProps } from "@/types/payment";
import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { toast } from "sonner";
// Define the type for the login parameters
interface webillParams {
  museumId?: string,
}

export const webillAction = async ({ museumId}: webillParams) => {
  try {
    if (!museumId ) {
      toast.error("museumId are required");
    } 

    const response = await apiRequest<ApiResponse<PaymentProps>>(
            `/bookings/payment/${museumId}`
        );
        return response;
    }
   catch (error) {
    // toast.error(error instanceof Error ? error.message : "webill pay update failed")
  }
 };