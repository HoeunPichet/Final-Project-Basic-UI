"use server";
import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { revalidatePath } from "next/cache";
import { toast } from "sonner";
// Define the type for the login parameters
interface webillParams {
  clientId: string,
  clientSecret: string,
  accountName: string,
  parentAccountNo: string
}

export const webillAction = async ({ clientId, clientSecret , accountName , parentAccountNo}: webillParams) => {
  try {
    if (!clientId || !clientSecret || !accountName ||  !parentAccountNo) {
      toast.error("clientId and clientSecret and accountName and parentAccountNo are required");
    }

    const response = await apiRequest<ApiResponse<null>>(
            `/profile/museum-owner/payment`,
            {
                method: "PUT",
                body: { clientId: clientId, clientSecret: clientSecret , accountName:accountName , parentAccountNo:parentAccountNo},
            }
        );
        revalidatePath("/museum-owner/museum")
        return response;
    }
   catch (error) {
    toast.error(error instanceof Error ? error.message : "webill pay update failed")
  }
 };