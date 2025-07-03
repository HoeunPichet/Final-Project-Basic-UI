"use server";

import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";

export const tourStatusAction  = async (
    tourId: string,
) => {
    console.log("tourId", tourId);
    const response = await apiRequest<ApiResponse<null>>(`/tours/${tourId}`, {
        method: "PATCH"
    });
    return response;
};
