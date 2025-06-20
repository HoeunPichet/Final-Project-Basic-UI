"use server";
import { SubscribeNotificationProps } from "@/types/notification";
import { ApiResponse } from "@/types/response";
import { apiRequest } from "@/utils/api";

export const subscribeNotification = async (
    data: SubscribeNotificationProps
) => {
    const response = await apiRequest<ApiResponse<null>>(
        `/notification/subscribe-notification`,
        {
            method: "POST",
            body: {
                subscriptionCode: data?.subscriptionCode || "",
            },
        }
    );

    return response;
};
