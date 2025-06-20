"use server";

import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { ParamValue } from "next/dist/server/request/params";
import {ReplyInputProps} from "@/app/(admin)/museum-owner/visitor/_components/reply-input";
import {ReviewComponentProps} from "@/app/(admin)/museum-owner/visitor/_components/visitor-engagement";

type ReviewProps = {
    reviewId?: string;
    museumId?: ParamValue;
    rating: number;
    comment: string;
};

export const reviewMuseum = async ({
    museumId,
    rating,
    comment,
}: ReviewProps) => {
    const response = await apiRequest<ApiResponse<null>>(
        `/reviews/${museumId}`,
        {
            method: "POST",
            body: { rating: rating, comment: comment },
        }
    );

    return response;
};

export const updateReview = async ({
    reviewId,
    rating,
    comment,
}: ReviewProps) => {
    const response = await apiRequest<ApiResponse<null>>(
        `/reviews/${reviewId}`,
        {
            method: "PUT",
            body: { rating: rating, comment: comment },
        }
    );

    return response;
};

export const replyReview = async ({reviewId, reply} : ReplyInputProps) => {
    const response = await apiRequest<ApiResponse<ReviewComponentProps>>(
        `/reviews/${reviewId}/reply`,
        {
            method: "PATCH",
            body: {
                replyText: reply,
            },
        }
    );

    return response;
}
