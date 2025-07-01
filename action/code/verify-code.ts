"use server";

import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";

export const verifyCode = async (code: string) => {
    const response = await apiRequest<ApiResponse<null>>(
        `/museums/management/verify/code?code-qr=${code}`,
        {
            method: "PATCH",
        }
    );

    console.log("response in verify code:", response);

    return {
        success: response?.success || false,
        message: response?.message || null,
        error: response?.errors?.message || null,
    };
};
