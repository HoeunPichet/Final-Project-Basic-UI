"use server";
import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { revalidatePath } from "next/cache";
import { toast } from "sonner";

export const webillGetAction = async () => {
  try {

    const response = await apiRequest<ApiResponse<null>>(
            `/profile/museum-owner/payment`,
            {
                method: "GET",
            }
        );
        revalidatePath("/museum-owner/museum")
        return response;
    }
   catch (error) {
    toast.error(error instanceof Error ? error.message : "webill pay get failed")
  }
 };