"use server";

import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { revalidatePath } from "next/cache";

// Confirm tour guide
export const confirmTourGuide = async (
    tourId: string,
    tourPrice: number,
    guideId: string[]
) => {
    const response = await apiRequest<ApiResponse<null>>(`/tours/${tourId}`, {
        method: "PUT",
        body: {
            tourPrice: tourPrice || 0,
            guideId: guideId,
        },
    });
    revalidatePath("/museum-owner/tour");

    return response;
};
