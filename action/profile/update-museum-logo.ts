"use server";
import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { revalidatePath } from "next/cache";
import { toast } from "sonner";
// Define the type for the login parameters
type logoImageProps = {
    logoLink : string;
}

export const editLogoAction = async ({logoLink}: logoImageProps) => {
  try {
    if (!logoLink ) {
      toast.error("LogoLink are required");
    }

    const response = await apiRequest<ApiResponse<null>>(
            `/profile/museum-owner/logo`,
            {
                method: "PUT",
                body: {logoLink:logoLink},
            }
        );
        revalidatePath("/museum-owner/museum")
        return response;
    }
   catch (error) {
    toast.error(error instanceof Error ? error.message : "logoLink update failed")
  }
 };