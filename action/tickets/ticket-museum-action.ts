"use server";
import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { revalidatePath } from "next/cache";
import { toast } from "sonner";
// Define the type for the login parameters
interface TicketParams {
  localPrice : number,
  foreignPrice: number,
  totalSlot: number
}

export const editTicketAction = async ({ localPrice, foreignPrice , totalSlot}: TicketParams) => {
  try {
    if (!localPrice || !foreignPrice || !totalSlot) {
      toast.error("localPrice and foreignPrice and  are required");
    }

    const response = await apiRequest<ApiResponse<null>>(
            `/tickets`,
            {
                method: "PUT",
                body: { localPrice: foreignPrice, foreignPrice: foreignPrice , totalSlot:totalSlot},
            }
        );
        revalidatePath("/museum-owner/museum")
        return response;
    }
   catch (error) {
    toast.error(error instanceof Error ? error.message : "Tickets update failed")
  }
 };