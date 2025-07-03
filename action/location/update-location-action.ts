"use server";
import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { revalidatePath } from "next/cache";
import { toast } from "sonner";
// Define the type for the login parameters
interface LocationParams {
  lat : number,
  lng: number,
  address: string
}

export const editLcationAction = async ({ lat, lng , address}: LocationParams) => {
  try {
    if (!lat || !lng || !address) {
      toast.error("lat and lng and address  are required");
    }

    const response = await apiRequest<ApiResponse<null>>(
            `/profile/museum-owner/location`,
            {
                method: "PUT",
                body: { lat: lat, lng: lng , address:address},
            }
        );
        revalidatePath("/museum-owner/museum")
        return response;
    }
   catch (error) {
    toast.error(error instanceof Error ? error.message : "Location update failed")
  }
 };