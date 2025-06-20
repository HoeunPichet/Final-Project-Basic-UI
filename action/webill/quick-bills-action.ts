"use server";
import { QuickBillWebill } from "@/types/quick-bill";
import { ApiResponseWebill } from "@/types/response";
import { apiRequestWebill } from "@/utils/api-webill";
import getCurrentDateTime from "./get-date";

// Define the type for quick bill parameters
interface QuickBillParams {
    account_name?: string;
    payment_type?: string;
    currency_code?: string;
    issue_datetime?: string;
    payment_term?: string;
    amount?: number;
    parent_account_no?: string
    remark?: string
}

// Create quick bill action
export const createQuickBillAction = async (params: QuickBillParams, token?: string) => {
    try {

        const response = await apiRequestWebill<ApiResponseWebill<QuickBillWebill>>(
            `/quick-bills`,
            {
                method: 'POST',
                body: {
                    account_name: params.account_name,
                    payment_type: params.payment_type,
                    currency_code: params.currency_code,
                    issue_datetime: getCurrentDateTime(),
                    amount: params.amount,
                    payment_term: params.payment_term,
                    parent_account_no: params.parent_account_no,
                    remark: params.remark
                },
                headers: {
                    "Authorization": `Bearer ${token}`
                }


            }
        );
        console.log("response", response)

        return response;
    } catch (error) {
        console.error("Quick bill creation error:", error);
        throw new Error(error instanceof Error ? error.message : "Quick bill creation failed");
    }
};