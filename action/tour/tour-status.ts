"use server";

import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";

export const tourStatusAction  = async (
    tourId: string,
) => {
    const response = await apiRequest<ApiResponse<null>>(`/tours/${tourId}`, {
        method: "PUT"
    });
    return response;
};
