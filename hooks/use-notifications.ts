import { Client } from "@stomp/stompjs";
import { useEffect, useState, useCallback, useRef } from "react";
import SockJS from "sockjs-client";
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
    originalId?: string;
}

export interface NotificationCount {
    unreadCount: number;
}

export interface NotificationResponse {
    status: number;
    message: string;
    data: Notification[] | NotificationCount | null;
}

export interface WebSocketNotificationResponse {
    unreadCount: number;
    notifications?: Notification[];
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

export interface WebSocketMessage {
    body: string;
}

export interface WebSocketFrame {
    command: string;
    headers: Record<string, string>;
    body: string;
}

export function useNotifications(jwtToken: string) {
    const [unreadCount, setUnreadCount] = useState<number>(0);
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [isConnected, setIsConnected] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [hasInitialData, setHasInitialData] = useState<boolean>(false);
    const stompClientRef = useRef<Client | null>(null);

    // WebSocket connection for real-time updates
    useEffect(() => {
        if (!jwtToken) {
            setIsConnected(false);
            setHasInitialData(false);
            return;
        }

        let fallbackTimer: NodeJS.Timeout;

        // Helper to map backend notification to frontend Notification type
        const mapNotification = (n: BackendNotification): Notification => ({
            id:
                parseInt(n.notificationId.replace(/-/g, ""), 16) %
                Number.MAX_SAFE_INTEGER, // Convert UUID to number
            title: n.title,
            description: n.message,
            time: n.createdAt || new Date().toISOString(),
            type: "info",
            isRead: !!n.isRead,
            redirectLink: n.redirectLink || undefined,
            createdAt: n.createdAt || undefined,
            updatedAt: n.updatedAt || undefined,
            originalId: n.notificationId,
        });

        const connectWebSocket = () => {
            try {
                const baseUrl =
                    process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
                const wsBase = baseUrl.replace(/\/api\/v1$/, ""); // Remove /api/v1 if present
                const wsUrl = `${wsBase}/ws`;

                console.log("🔌 Attempting WebSocket connection to:", wsUrl);
                console.log("🔌 Base URL:", baseUrl);
                console.log("🔌 WS Base:", wsBase);
                console.log("🔌 JWT Token available:", !!jwtToken);

                const socket = new SockJS(wsUrl);
                const stompClient = new Client({
                    webSocketFactory: () => socket as WebSocket,
                    connectHeaders: { Authorization: "Bearer " + jwtToken },
                    onConnect: (frame: WebSocketFrame) => {
                        console.log("✅ Connected to WebSocket:", frame);
                        setIsConnected(true);
                        setError(null);

                        // Subscribe to notification channels
                        subscribeToNotificationChannels(stompClient);

                        // Request initial data immediately after connection
                        console.log("🔄 Requesting initial data...");
                        stompClient.publish({
                            destination: "/app/notification/count",
                            body: "",
                        });
                        stompClient.publish({
                            destination: "/app/notification/recent",
                            body: "",
                        });

                        // Fallback: use REST API if WebSocket doesn't respond within 3 seconds
                        fallbackTimer = setTimeout(async () => {
                            if (!hasInitialData) {
                                console.log(
                                    "🔄 Fallback: using REST API for initial data..."
                                );
                                try {
                                    // Fetch unread count via REST API
                                    const countResponse =
                                        await apiRequestClient<
                                            BackendApiResponse<BackendCountPayload>
                                        >(
                                            "/notification/realtime/count",
                                            jwtToken,
                                            { method: "GET" }
                                        );

                                    console.log(
                                        "📊 Count response:",
                                        countResponse
                                    );

                                    // Handle different response structures
                                    let countData: BackendCountPayload | null =
                                        null;
                                    if (
                                        (
                                            countResponse as BackendApiResponse<BackendCountPayload>
                                        )?.payload
                                    ) {
                                        countData = (
                                            countResponse as BackendApiResponse<BackendCountPayload>
                                        ).payload;
                                    } else if (
                                        (
                                            countResponse as unknown as NotificationResponse
                                        )?.data
                                    ) {
                                        const data = (
                                            countResponse as unknown as NotificationResponse
                                        ).data as NotificationCount;
                                        countData = {
                                            unreadCount: data.unreadCount,
                                        };
                                    }

                                    if (
                                        countData &&
                                        countData.unreadCount !== undefined
                                    ) {
                                        setUnreadCount(
                                            countData.unreadCount || 0
                                        );
                                        setHasInitialData(true);
                                        console.log(
                                            "📊 REST API unread count:",
                                            countData.unreadCount
                                        );
                                    }

                                    // Fetch recent notifications via REST API
                                    const notificationsResponse =
                                        await apiRequestClient<
                                            BackendApiResponse<BackendNotificationPayload>
                                        >(
                                            "/notification/realtime/recent",
                                            jwtToken,
                                            { method: "GET" }
                                        );

                                    console.log(
                                        "📋 Notifications response:",
                                        notificationsResponse
                                    );

                                    // Handle different response structures
                                    let notificationData:
                                        | BackendNotification[]
                                        | null = null;
                                    if (
                                        (
                                            notificationsResponse as BackendApiResponse<BackendNotificationPayload>
                                        )?.payload?.notifications
                                    ) {
                                        notificationData = (
                                            notificationsResponse as BackendApiResponse<BackendNotificationPayload>
                                        ).payload.notifications;
                                    } else if (
                                        (
                                            notificationsResponse as unknown as NotificationResponse
                                        )?.data
                                    ) {
                                        const data = (
                                            notificationsResponse as unknown as NotificationResponse
                                        ).data as Notification[];
                                        notificationData = data.map((n) => ({
                                            notificationId: n.id.toString(),
                                            userId: "",
                                            title: n.title,
                                            message: n.description,
                                            isRead: n.isRead,
                                            redirectLink:
                                                n.redirectLink || null,
                                            createdAt: n.createdAt || null,
                                            updatedAt: n.updatedAt || null,
                                        }));
                                    }

                                    if (
                                        notificationData &&
                                        Array.isArray(notificationData)
                                    ) {
                                        setNotifications(
                                            notificationData.map(
                                                mapNotification
                                            )
                                        );
                                        console.log(
                                            "📋 REST API notifications:",
                                            notificationData.length
                                        );
                                    }
                                } catch (err) {
                                    console.error(
                                        "REST API fallback failed:",
                                        err
                                    );
                                }
                            }
                        }, 3000);
                    },
                    onDisconnect: () => {
                        console.log("❌ WebSocket disconnected");
                        setIsConnected(false);
                        setHasInitialData(false);
                        if (fallbackTimer) clearTimeout(fallbackTimer);
                    },
                    onStompError: (frame: WebSocketFrame) => {
                        console.error("❌ STOMP Error:", frame);
                        setError("WebSocket connection failed");
                        setIsConnected(false);
                        setHasInitialData(false);
                        if (fallbackTimer) clearTimeout(fallbackTimer);
                    },
                    onWebSocketError: (event: Event) => {
                        console.error("❌ WebSocket Error:", event);
                        console.error("❌ WebSocket Error details:", {
                            type: event.type,
                            target: event.target,
                            currentTarget: event.currentTarget,
                            eventPhase: event.eventPhase,
                            bubbles: event.bubbles,
                            cancelable: event.cancelable,
                            defaultPrevented: event.defaultPrevented,
                            composed: event.composed,
                            timeStamp: event.timeStamp,
                            isTrusted: event.isTrusted,
                        });
                        setError("WebSocket connection failed");
                        setIsConnected(false);
                        setHasInitialData(false);
                        if (fallbackTimer) clearTimeout(fallbackTimer);
                    },
                });

                stompClientRef.current = stompClient;
                console.log("🔌 Activating STOMP client...");
                stompClient.activate();
            } catch (err) {
                console.error("❌ WebSocket connection error:", err);
                console.error("❌ Error details:", {
                    name: err instanceof Error ? err.name : 'Unknown',
                    message: err instanceof Error ? err.message : String(err),
                    stack: err instanceof Error ? err.stack : undefined,
                });
                setError("Failed to connect to WebSocket");
                setIsConnected(false);
                setHasInitialData(false);
                if (fallbackTimer) clearTimeout(fallbackTimer);
            }
        };

        const subscribeToNotificationChannels = (stompClient: Client) => {
            // Subscribe to unread count updates
            stompClient.subscribe(
                "/user/queue/notification/count-update",
                (message: WebSocketMessage) => {
                    const data: WebSocketNotificationResponse = JSON.parse(
                        message.body
                    );
                    console.log("📊 Received count update:", data);
                    setUnreadCount(data.unreadCount || 0);
                    setHasInitialData(true);
                }
            );

            // Subscribe to new notifications
            stompClient.subscribe(
                "/user/queue/notification/new",
                (message: WebSocketMessage) => {
                    const data: WebSocketNotificationResponse = JSON.parse(
                        message.body
                    );
                    console.log("📱 Received new notification:", data);
                    if (data.notifications && data.notifications.length > 0) {
                        const notification = data.notifications[0];
                        // Convert Notification to BackendNotification format
                        const backendNotification: BackendNotification = {
                            notificationId: notification.id.toString(),
                            userId: "",
                            title: notification.title,
                            message: notification.description,
                            isRead: notification.isRead,
                            redirectLink: notification.redirectLink || null,
                            createdAt: notification.createdAt || null,
                            updatedAt: notification.updatedAt || null,
                        };
                        setNotifications((prev) => [
                            mapNotification(backendNotification),
                            ...prev,
                        ]);
                    }
                    setUnreadCount(data.unreadCount || 0);
                    setHasInitialData(true);
                }
            );

            // Subscribe to all notifications
            stompClient.subscribe(
                "/user/queue/notification/all",
                (message: WebSocketMessage) => {
                    const data: WebSocketNotificationResponse = JSON.parse(
                        message.body
                    );
                    console.log("📋 Received all notifications:", data);
                    if (
                        data.notifications &&
                        Array.isArray(data.notifications)
                    ) {
                        const backendNotifications: BackendNotification[] =
                            data.notifications.map((notification) => ({
                                notificationId: notification.id.toString(),
                                userId: "",
                                title: notification.title,
                                message: notification.description,
                                isRead: notification.isRead,
                                redirectLink: notification.redirectLink || null,
                                createdAt: notification.createdAt || null,
                                updatedAt: notification.updatedAt || null,
                            }));
                        setNotifications(
                            backendNotifications.map(mapNotification)
                        );
                    }
                    setUnreadCount(data.unreadCount || 0);
                    setHasInitialData(true);
                }
            );

            // Subscribe to subscription confirmation
            stompClient.subscribe(
                "/user/queue/notification/subscribed",
                (message: WebSocketMessage) => {
                    console.log("✅ Subscription confirmed:", message.body);
                }
            );

            // Subscribe to unsubscription confirmation
            stompClient.subscribe(
                "/user/queue/notification/unsubscribed",
                (message: WebSocketMessage) => {
                    console.log("❌ Unsubscription confirmed:", message.body);
                }
            );
        };

        connectWebSocket();

        // Cleanup function
        return () => {
            if (stompClientRef.current) {
                stompClientRef.current.deactivate();
                stompClientRef.current = null;
            }
            setIsConnected(false);
            setHasInitialData(false);
            if (fallbackTimer) clearTimeout(fallbackTimer);
        };
    }, [jwtToken, hasInitialData]);

    // Manual request functions
    const requestUnreadCount = useCallback(() => {
        if (!stompClientRef.current || !isConnected) {
            return;
        }

        stompClientRef.current.publish({
            destination: "/app/notification/count",
            body: "",
        });
    }, [isConnected]);

    const requestRecentNotifications = useCallback(() => {
        if (!stompClientRef.current || !isConnected) {
            return;
        }

        stompClientRef.current.publish({
            destination: "/app/notification/recent",
            body: "",
        });
    }, [isConnected]);

    const subscribeToCountUpdates = useCallback(() => {
        if (!stompClientRef.current || !isConnected) {
            return;
        }

        stompClientRef.current.publish({
            destination: "/app/notification/subscribe",
            body: "",
        });
    }, [isConnected]);

    const subscribeToAllNotifications = useCallback(() => {
        if (!stompClientRef.current || !isConnected) {
            return;
        }

        stompClientRef.current.publish({
            destination: "/app/notification/subscribe",
            body: "",
        });
    }, [isConnected]);

    // Mark as read functions using REST API
    const markAsRead = useCallback(
        async (notificationId: number) => {
            if (!jwtToken) {
                console.error("❌ No JWT token available for markAsRead");
                return;
            }

            try {
                console.log(
                    "📝 Starting markAsRead for notification:",
                    notificationId
                );
                setIsLoading(true);

                // Find the original notification to get the UUID
                const notification = notifications.find(
                    (n) => n.id === notificationId
                );
                if (!notification) {
                    console.error("❌ Notification not found:", notificationId);
                    return;
                }

                // Use the stored original UUID
                const originalUUID = notification.originalId;
                if (!originalUUID) {
                    console.error(
                        "❌ Original UUID not found for notification:",
                        notificationId
                    );
                    return;
                }

                console.log("📝 Using UUID for API call:", originalUUID);

                const response = await apiRequestClient<NotificationResponse>(
                    `/notification/${originalUUID}`,
                    jwtToken,
                    {
                        method: "PATCH",
                        body: { isRead: true },
                    }
                );

                console.log("📝 markAsRead response:", response);

                // Check different possible response structures
                const isSuccess =
                    (response as NotificationResponse)?.status === 200 ||
                    (response as unknown as BackendApiResponse<unknown>)?.success === true ||
                    (response as unknown as BackendApiResponse<unknown>)?.status === "OK";

                console.log("📝 Is success:", isSuccess);

                if (isSuccess) {
                    console.log(
                        "✅ Marking notification as read in local state"
                    );
                    // Update local state
                    setNotifications((prev) =>
                        prev.map((notification) =>
                            notification.id === notificationId
                                ? { ...notification, isRead: true }
                                : notification
                        )
                    );
                    setUnreadCount((prev) => Math.max(0, prev - 1));
                    console.log("✅ Local state updated successfully");
                } else {
                    console.error(
                        "❌ markAsRead failed - response not successful:",
                        response
                    );
                }
            } catch (err) {
                console.error("❌ Failed to mark notification as read:", err);
            } finally {
                setIsLoading(false);
            }
        },
        [jwtToken, notifications]
    );

    const markAllAsRead = useCallback(async () => {
        if (!jwtToken) return;

        try {
            setIsLoading(true);
            const response = await apiRequestClient<NotificationResponse>(
                "/notification",
                jwtToken,
                {
                    method: "PATCH",
                    body: { markAllAsRead: true },
                }
            );

            if ((response as NotificationResponse)?.status === 200) {
                // Update local state
                setNotifications((prev) =>
                    prev.map((notification) => ({
                        ...notification,
                        isRead: true,
                    }))
                );
                setUnreadCount(0);
            }
        } catch (err) {
            console.error("Failed to mark all notifications as read:", err);
        } finally {
            setIsLoading(false);
        }
    }, [jwtToken]);

    // Fetch functions for initial load
    const fetchUnreadCount = useCallback(() => {
        requestUnreadCount();
    }, [requestUnreadCount]);

    const fetchRecentNotifications = useCallback(() => {
        requestRecentNotifications();
    }, [requestRecentNotifications]);

    return {
        unreadCount,
        notifications,
        isConnected,
        isLoading,
        hasInitialData,
        error,
        markAsRead,
        markAllAsRead,
        fetchUnreadCount,
        fetchRecentNotifications,
        requestUnreadCount,
        requestRecentNotifications,
        subscribeToCountUpdates,
        subscribeToAllNotifications,
    };
}