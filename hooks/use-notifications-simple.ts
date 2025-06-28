import { useEffect, useState, useCallback } from "react";
import { apiRequestClient } from "@/utils/api-client";

export interface Notification {
    id: number;
    title: string;
    description: string;
    time: string;
    type: string;
    isRead: boolean;
    createdAt?: string;
    message?: string;
    redirectLink?: string;
    updatedAt?: string;
}

export interface NotificationCount {
    unreadCount: number;
}

export interface NotificationResponse {
    status: number;
    message: string;
    data: Notification[] | NotificationCount | null;
}

// Backend response interfaces
export interface BackendNotificationPayload {
    notifications: BackendNotification[];
    unreadCount: number;
    message: string;
    timestamp: string;
    type: string | null;
}

export interface BackendNotification {
    notificationId: string;
    userId: string;
    title: string;
    message: string;
    isRead: boolean | null;
    redirectLink: string | null;
    createdAt: string | null;
    updatedAt: string | null;
}

export interface BackendCountPayload {
    unreadCount: number;
}

export interface BackendApiResponse<T> {
    message: string;
    payload: T;
    status: string;
    success: boolean;
    timestamp: string;
}

export function useNotificationsSimple(jwtToken: string) {
    const [unreadCount, setUnreadCount] = useState<number>(0);
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [isConnected, setIsConnected] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    // Helper to map backend notification to frontend Notification type
    const mapNotification = (n: BackendNotification): Notification => ({
        id: parseInt(n.notificationId.replace(/-/g, ''), 16) % Number.MAX_SAFE_INTEGER, // Convert UUID to number
        title: n.title,
        description: n.message,
        time: n.createdAt || new Date().toISOString(),
        type: "info",
        isRead: !!n.isRead,
        redirectLink: n.redirectLink || undefined,
        createdAt: n.createdAt || undefined,
        updatedAt: n.updatedAt || undefined,
    });

    // Get unread count via REST API
    const fetchUnreadCount = useCallback(async () => {
        if (!jwtToken) {
            console.log("No JWT token available for fetchUnreadCount");
            return;
        }

        try {
            console.log("Fetching unread count...");
            const response = await apiRequestClient<BackendApiResponse<BackendCountPayload>>(
                "/notification/realtime/count",
                jwtToken
            );
            console.log("Unread count response:", response);
            
            // Handle different response structures
            let countData: BackendCountPayload | null = null;
            if ((response as unknown as BackendApiResponse<BackendCountPayload>)?.payload) {
                countData = (response as unknown as BackendApiResponse<BackendCountPayload>).payload;
            } else if ((response as unknown as NotificationResponse)?.data) {
                const data = (response as unknown as NotificationResponse).data as NotificationCount;
                countData = { unreadCount: data.unreadCount };
            }
            
            if (countData && countData.unreadCount !== undefined) {
                setUnreadCount(countData.unreadCount || 0);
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
            const response = await apiRequestClient<BackendApiResponse<BackendNotificationPayload>>(
                "/notification/realtime/recent",
                jwtToken
            );
            console.log("Recent notifications response:", response);
            
            // Handle different response structures
            let notificationData: BackendNotification[] | null = null;
            if ((response as unknown as BackendApiResponse<BackendNotificationPayload>)?.payload?.notifications) {
                notificationData = (response as unknown as BackendApiResponse<BackendNotificationPayload>).payload.notifications;
            } else if ((response as unknown as NotificationResponse)?.data) {
                const data = (response as unknown as NotificationResponse).data as Notification[];
                notificationData = data.map(n => ({
                    notificationId: n.id.toString(),
                    userId: '',
                    title: n.title,
                    message: n.description,
                    isRead: n.isRead,
                    redirectLink: n.redirectLink || null,
                    createdAt: n.createdAt || null,
                    updatedAt: n.updatedAt || null,
                }));
            }
            
            if (notificationData && Array.isArray(notificationData)) {
                setNotifications(notificationData.map(mapNotification));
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
            
            if ((response as NotificationResponse)?.status === 200) {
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
            
            if ((response as NotificationResponse)?.status === 200) {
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