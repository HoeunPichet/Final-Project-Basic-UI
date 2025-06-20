"use server";
import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { revalidatePath } from "next/cache";
import { toast } from "sonner";
// Define the type for the login parameters
interface AboutMuseumParams {
  name : string,
  categoryId: string | "", 
  description: string | "";
}

export const editAboutMuseumAction = async ({ name, categoryId , description}: AboutMuseumParams) => {
  try {
    if (!name || !categoryId || !description) {
      toast.error("name and categoryId and description are required");
    }

    const response = await apiRequest<ApiResponse<null>>(
            `/profile/museum-owner/about`,
            {
                method: "PUT",
                body: { name: name, categoryId: categoryId , description:description},
            }
        );
        revalidatePath("/museum-owner/museum")
        return response;
    }
   catch (error) {
    toast.error(error instanceof Error ? error.message : "AboutMuseum update failed")
  }
 };