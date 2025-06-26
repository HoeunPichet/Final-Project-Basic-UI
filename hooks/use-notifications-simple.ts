import { useEffect, useState, useCallback } from "react";
import { apiRequestClient } from "@/utils/api-client";

export interface Notification {
    id: number;
    title: string;
    description: string;
    time: string;
    type: string;
    isRead: boolean;
}

export interface NotificationCount {
    unreadCount: number;
}

export interface NotificationResponse {
    status: number;
    message: string;
    data: Notification[] | NotificationCount | null;
}

export function useNotificationsSimple(jwtToken: string) {
    const [unreadCount, setUnreadCount] = useState<number>(0);
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [isConnected, setIsConnected] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    // Get unread count via REST API
    const fetchUnreadCount = useCallback(async () => {
        if (!jwtToken) {
            console.log("No JWT token available for fetchUnreadCount");
            return;
        }

        try {
            console.log("Fetching unread count...");
            const response = await apiRequestClient<NotificationResponse>(
                "/notification/realtime/count",
                jwtToken
            );
            console.log("Unread count response:", response);
            
            if (response.status === 200 && response.data) {
                const countData = response.data as NotificationCount;
                setUnreadCount(countData.unreadCount);
            }
        } catch (err) {
            console.error("Failed to fetch unread count:", err);
            setError("Failed to fetch unread count");
        }
    }, [jwtToken]);

    // Get recent notifications via REST API
    const fetchRecentNotifications = useCallback(async () => {
        if (!jwtToken) {
            console.log("No JWT token available for fetchRecentNotifications");
            return;
        }

        setIsLoading(true);
        try {
            console.log("Fetching recent notifications...");
            const response = await apiRequestClient<NotificationResponse>(
                "/notification/realtime/recent",
                jwtToken
            );
            console.log("Recent notifications response:", response);
            
            if (response.status === 200 && response.data) {
                const notificationData = response.data as Notification[];
                setNotifications(notificationData);
            }
        } catch (err) {
            console.error("Failed to fetch notifications:", err);
            setError("Failed to fetch notifications");
        } finally {
            setIsLoading(false);
        }
    }, [jwtToken]);

    // Mark all notifications as read
    const markAllAsRead = useCallback(async () => {
        if (!jwtToken) {
            console.log("No JWT token available for markAllAsRead");
            return;
        }

        try {
            console.log("Marking all as read...");
            const response = await apiRequestClient<NotificationResponse>(
                "/notification",
                jwtToken,
                {
                    method: "PATCH",
                    body: { markAllAsRead: true }
                }
            );
            console.log("Mark all as read response:", response);
            
            if (response.status === 200) {
                setUnreadCount(0);
                setNotifications(prev => 
                    prev.map(notification => ({ ...notification, isRead: true }))
                );
            }
        } catch (err) {
            console.error("Failed to mark all as read:", err);
            setError("Failed to mark all as read");
        }
    }, [jwtToken]);

    // Mark specific notification as read
    const markAsRead = useCallback(async (notificationId: number) => {
        if (!jwtToken) {
            console.log("No JWT token available for markAsRead");
            return;
        }

        try {
            console.log("Marking notification as read:", notificationId);
            const response = await apiRequestClient<NotificationResponse>(
                `/notification/${notificationId}`,
                jwtToken,
                {
                    method: "PATCH",
                    body: { isRead: true }
                }
            );
            console.log("Mark as read response:", response);
            
            if (response.status === 200) {
                setUnreadCount(prev => Math.max(0, prev - 1));
                setNotifications(prev => 
                    prev.map(notification => 
                        notification.id === notificationId 
                            ? { ...notification, isRead: true }
                            : notification
                    )
                );
            }
        } catch (err) {
            console.error("Failed to mark as read:", err);
            setError("Failed to mark as read");
        }
    }, [jwtToken]);

    // Initial data fetch
    useEffect(() => {
        console.log("useNotificationsSimple: JWT token changed:", jwtToken ? "Present" : "Not present");
        
        if (jwtToken) {
            console.log("Initializing notification system with token");
            fetchUnreadCount();
            fetchRecentNotifications();
            setIsConnected(true); // For now, just assume connected if we have a token
        } else {
            console.log("No JWT token, notification system not initialized");
            setIsConnected(false);
            setUnreadCount(0);
            setNotifications([]);
        }
    }, [jwtToken, fetchUnreadCount, fetchRecentNotifications]);

    return {
        unreadCount,
        notifications,
        isConnected,
        isLoading,
        error,
        fetchUnreadCount,
        fetchRecentNotifications,
        markAllAsRead,
        markAsRead,
    };
} 