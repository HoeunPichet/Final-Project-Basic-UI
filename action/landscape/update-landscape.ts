"use server";
import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { revalidatePath } from "next/cache";
import { toast } from "sonner";
// Define the type for the login parameters
type landsacpeImageProps = {
    landscapeLink : {
        images? : string[]
    }

}

export const editLandscapeAction = async ({landscapeLink}: landsacpeImageProps) => {
  try {
    if (!landscapeLink ) {
      toast.error("landscapeLink are required");
    }

    const response = await apiRequest<ApiResponse<null>>(
            `/profile/museum-owner/landscape`,
            {
                method: "PUT",
                body: {landscapeLink},
            }
        );
        revalidatePath("/museum-owner/museum")
        return response;
    }
   catch (error) {
    toast.error(error instanceof Error ? error.message : "landscapeLink update failed")
  }
 };