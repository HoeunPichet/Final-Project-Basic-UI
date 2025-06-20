"use server";

import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";
import { revalidatePath } from "next/cache";
// import { toast } from "sonner";

type FavoriteProps = {
    museumId: number | string;
    status: "FAVORITE" | "UNFAVORITE";
    visitorId?: string | null;
};

export const updateFavorite = async ({
    museumId,
    status,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    visitorId,
}: FavoriteProps) => {
    console.log("museumId" ,museumId)


    const response = await apiRequest<ApiResponse<null>>(
        `/favorites/${museumId}?favoriteType=${status}`,
        {
            method: "POST",
        }
    );
    console.log("favorite" , response)
     revalidatePath("/profile/favorite-museum");

    return response;
};
