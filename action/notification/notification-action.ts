"use server";
import {
    SubscribeNotificationProps,
    UnsubscribeNotificationProps,
} from "@/types/notification";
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
        `/notification/unsubscribe-device?deviceId=${data.deviceId}`,
        {
            method: "POST",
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
    return await apiRequest<ApiResponse<null>>(`/notification`, {
        method: "PATCH",
    });
};

// Fetch all notifications for a user
export const fetchNotifications = async (token: string) => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/notifications`,
        {
            headers: { Authorization: `Bearer ${token}` },
        }
    );
    if (!res.ok) throw new Error("Failed to fetch notifications");
    return res.json();
};

// Fetch unread notification count for a user
export const fetchUnreadCount = async (token: string) => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/notifications/unread-count`,
        {
            headers: { Authorization: `Bearer ${token}` },
        }
    );
    if (!res.ok) throw new Error("Failed to fetch unread count");
    return res.json();
};
