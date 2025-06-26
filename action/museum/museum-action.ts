"use server";

import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";

type MuseumConfirmProps = {
    museumId: string;
};

export const approveMuseum = async ({ museumId }: MuseumConfirmProps) => {
    const response = await apiRequest<ApiResponse<null>>(
        `/museums/approve/${museumId}`,
        {
            method: "PATCH",
        }
    );

    return response;
};
