"use server";
import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { revalidatePath } from "next/cache";
import { toast } from "sonner";
// Define the type for the login parameters
interface ContactNumberParams {
  contactNumber : string,
}

export const contactNumberAction = async ({contactNumber}: ContactNumberParams) => {
  try {
    if (!contactNumber) {
      toast.error("contactNumber are required");
    }

    const response = await apiRequest<ApiResponse<null>>(
            `/profile/museum-owner/contact`,
            {
                method: "PUT",
                body: { contactNumber : contactNumber},
            }
        );
        revalidatePath("/museum-owner/museum")
        return response;
    }
   catch (error) {
    toast.error(error instanceof Error ? error.message : "contactNumber update failed")
  }
 };