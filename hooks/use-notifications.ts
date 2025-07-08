import { useEffect, useState, useCallback, useRef } from "react";
import {
    markNotificationAsRead,
    markAllNotificationsAsRead,
    fetchUnreadCount,
} from "@/action/notification/notification-action";

export interface Notification {
    id: number;
    notificationId: string;
    title: string;
    description: string;
    time: string;
    type: string;
    isRead: boolean;
    createdAt?: string;
    message?: string;
    redirectLink?: string;
    updatedAt?: string;
    originalId?: string;
}

export function useNotifications(
    jwtToken: string,
    initialNotifications: Notification[] = [],
    initialUnreadCount: number = 0
) {
    const wsRef = useRef<WebSocket | null>(null);
    const [notifications, setNotifications] = useState(initialNotifications);
    const [unreadCount, setUnreadCount] = useState(initialUnreadCount);
    const [isConnected, setIsConnected] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!jwtToken) {
            return;
        }
        const wsUrl =
            process.env.NEXT_PUBLIC_WS_URL ||
            (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080")
                .replace(/\/api\/v1$/, "")
                .replace(/^http/, "ws") + "/ws-native";
        const ws = new WebSocket(wsUrl);
        wsRef.current = ws;

        ws.onopen = () => {
            setIsConnected(true);
            setError(null);
            ws.send(
                JSON.stringify({ action: "authenticate", token: jwtToken })
            );
        };

        ws.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);
                if (data.type === "authenticated") {
                    ws.send(JSON.stringify({ action: "getUnreadCount" }));
                    ws.send(
                        JSON.stringify({ action: "getNotificationHistory" })
                    );
                } else if (
                    data.unreadCount !== undefined &&
                    data.notifications
                ) {
                    setUnreadCount(data.unreadCount);
                    setNotifications(
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        (data.notifications || []).map((n: any) => ({
                            id: n.notificationId,
                            title: n.title,
                            description: n.message,
                            time: n.createdAt,
                            type: n.type || "",
                            isRead: n.isRead,
                            createdAt: n.createdAt,
                            message: n.message,
                            redirectLink: n.redirectLink,
                            updatedAt: n.updatedAt,
                            originalId: n.notificationId,
                        }))
                    );
                } else if (data.unreadCount !== undefined) {
                    setUnreadCount(data.unreadCount);
                } else if (data.type === "error") {
                    setError(data.message);
                }
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
            } catch (e) {
                // Ignore invalid JSON
            }
        };

        ws.onclose = () => {
            setIsConnected(false);
            wsRef.current = null;
        };

        ws.onerror = () => {
            setError("WebSocket error");
        };

        return () => {
            ws.close();
        };
    }, [jwtToken]);

    // Optionally, allow sending custom actions
    const sendMessage = useCallback((msg: object) => {
        if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
            wsRef.current.send(JSON.stringify(msg));
        }
    }, []);

    // Add placeholder implementations for NotificationContextType
    const isLoading = false;
    const hasInitialData = true;

    // Mark all notifications as read
    const markAllAsRead = useCallback(async () => {
        try {
            await markAllNotificationsAsRead();
            setNotifications((prev) =>
                prev.map((n) => ({ ...n, isRead: true }))
            );
            setUnreadCount(0);
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (err) {
            setError("Failed to mark all as read");
        }
    }, []);

    // Mark specific notification as read
    const markAsRead = useCallback(async (notificationId: number) => {
        try {
            await markNotificationAsRead(notificationId);
            setNotifications((prev) =>
                prev.map((notification) =>
                    notification.id === notificationId
                        ? { ...notification, isRead: true }
                        : notification
                )
            );
            setUnreadCount((prev) => Math.max(0, prev - 1));
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (err) {
            setError("Failed to mark as read");
        }
    }, []);

    const fetchRecentNotifications = () => {};
    const requestUnreadCount = () => {};
    const requestRecentNotifications = () => {};
    const subscribeToCountUpdates = () => {};
    const subscribeToAllNotifications = () => {};

    return {
        notifications,
        unreadCount,
        isConnected,
        isLoading,
        hasInitialData,
        error,
        markAllAsRead,
        markAsRead,
        fetchRecentNotifications,
        fetchUnreadCount,
        requestUnreadCount,
        requestRecentNotifications,
        subscribeToCountUpdates,
        subscribeToAllNotifications,
        sendMessage,
    };
}
