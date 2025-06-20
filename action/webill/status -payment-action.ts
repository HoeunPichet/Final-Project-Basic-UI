"use server";
import { ApiResponseWebill } from "@/types/response";
import { StatusPayment } from "@/types/status-payment";
import { apiRequestWebill } from "@/utils/api-webill";
import { toast } from "sonner";
// Define the type for the login parameters
interface statusWebillParams {
  bill_no: string[];
  token?: string
}

export const statusWebillAction = async ({bill_no , token}: statusWebillParams) => {
  try {
    const response = await apiRequestWebill<ApiResponseWebill<StatusPayment[]>>(
            `/payments/check-status`,
            {
                method: "POST",
                body: {bill_no},
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );
        return response;
    }
   catch (error) {
    toast.error(error instanceof Error ? error.message : "webill check status  failed")
  }
 };