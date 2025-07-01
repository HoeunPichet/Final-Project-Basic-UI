"use server";
import { SubscribeNotificationProps, UnsubscribeNotificationProps } from "@/types/notification";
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
                externalUserId: data?.externalUserId || "",
                userRole: data?.userRole || "",
                deviceId: data.deviceId,
            },
        }
    );

    return response;
};

export const unsubscribeNotification = async (
    data: UnsubscribeNotificationProps
) => {
    const response = await apiRequest<ApiResponse<null>>(
        `/notification/unsubscribe-device`,
        {
            method: "POST",
            body: {
                deviceId: data.deviceId,
            },
        }
    );

    return response;
};

// Mark a single notification as read
export const markNotificationAsRead = async (notificationId: number) => {
    return await apiRequest<ApiResponse<null>>(
        `/notification/${notificationId}`,
        { method: "PATCH" }
    );
};

// Mark all notifications as read
export const markAllNotificationsAsRead = async () => {
    return await apiRequest<ApiResponse<null>>(
        `/notification`,
        { method: "PATCH" }
    );
};
