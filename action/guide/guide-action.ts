"use server";

import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { revalidatePath } from "next/cache";

type GuideProps = {
    data: {
        guideName?: string;
        contactNumber?: string;
        isAvailable?: boolean;
        staticQrLink?: string;
    };
};

export const addGuide = async ({ data }: GuideProps) => {
    const response = await apiRequest<ApiResponse<null>>(`/guide`, {
        method: "POST",
        body: data,
    });

    revalidatePath("/museum-owner/guides");
    return response;
};

export const updateGuide = async ({
    guideId,
    data,
}: { guideId: string } & GuideProps) => {
    const response = await apiRequest<ApiResponse<null>>(`/guide/${guideId}`, {
        method: "PUT",
        body: data,
    });

    revalidatePath("/museum-owner/guides");
    return response;
};
