"use server";

import { UpdateZoneProps } from "@/types/zone";
import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";


export const updateZoneInformation = async (zoneId: string, data: UpdateZoneProps, uploadImage: string) => {
    const response = await apiRequest<ApiResponse<null>>(
        `/zones/${zoneId}`,
        {
            method: "PUT",
            body: {
                name: data?.name || "",
                categoryId: data?.categoryId || "",
                videoLink: data?.videoLink || "",
                description: data?.description || "",
                pictureLink: uploadImage || "",
            },
        }
    );

    return response;
};
