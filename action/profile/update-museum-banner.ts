"use server";
import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { revalidatePath } from "next/cache";
import { toast } from "sonner";
// Define the type for the login parameters
type bannerImageProps = {
    bannerLink : string;
}

export const editBannerAction = async ({bannerLink}: bannerImageProps) => {
  try {
    if (!bannerLink ) {
      toast.error("bannerLink are required");
    }

    const response = await apiRequest<ApiResponse<null>>(
            `/profile/museum-owner/banner`,
            {
                method: "PUT",
                body: {bannerLink:bannerLink},
            }
        );
        revalidatePath("/museum-owner/museum")
        return response;
    }
   catch (error) {
    toast.error(error instanceof Error ? error.message : "bannerLink update failed")
  }
 };