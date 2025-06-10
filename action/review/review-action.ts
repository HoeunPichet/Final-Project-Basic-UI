"use server";

import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { ParamValue } from "next/dist/server/request/params";

type ReviewProps = {
    museumId: ParamValue;
    rating: number;
    comment: string;
};

export const reviewMuseum = async ({
    museumId,
    rating,
    comment,
}: ReviewProps) => {
    const response = await apiRequest<ApiResponse<unknown>>(
        `/reviews?museumId=${museumId}`,
        {
            method: "POST",
            body: { rating, comment },
        }
    );

    return response;
};
