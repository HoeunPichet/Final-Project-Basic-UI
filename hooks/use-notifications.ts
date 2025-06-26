import { Client } from "@stomp/stompjs";
import { useEffect, useState, useCallback } from "react";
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

export function useNotifications(jwtToken: string) {
    const [unreadCount, setUnreadCount] = useState<number>(0);
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [isConnected, setIsConnected] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    // WebSocket connection for real-time updates
    useEffect(() => {
        if (!jwtToken) {
            setIsConnected(false);
            return;
        }

        let stompClient: Client | null = null;

        const connectWebSocket = () => {
            try {
                const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';
                const wsBase = baseUrl.replace(/\/api\/v1$/, ''); // Remove /api/v1 if present
                const wsUrl = `${wsBase}/ws?token=${jwtToken}`;

                console.log("🔌 Connecting to WebSocket:", wsUrl);
                const socket = new SockJS(wsUrl);
                stompClient = new Client({
                    webSocketFactory: () => socket as any,
                    onConnect: () => {
                        console.log("🔌 WebSocket connected successfully");
                        setIsConnected(true);
                        setError(null);

                        // Subscribe to full notification history (real time)
                        stompClient?.subscribe(
                            "/user/queue/notification/all",
                            (message) => {
                                try {
                                    const data = JSON.parse(message.body);
                                    setNotifications(data.notifications || []);
                                    setUnreadCount(data.unreadCount || 0);
                                    console.log("[WS] Full notification list received", data);
                                } catch (err) {
                                    console.error("Failed to parse notification history message:", err);
                                }
                            }
                        );

                        // (Optional) Subscribe to new notification for toasts/popups
                        stompClient?.subscribe(
                            "/user/queue/notification/new",
                            (message) => {
                                try {
                                    const data = JSON.parse(message.body);
                                    // You can show a toast or popup here
                                    console.log("[WS] New notification received for toast:", data);
                                } catch (err) {
                                    console.error("Failed to parse new notification message:", err);
                                }
                            }
                        );
                    },
                    onDisconnect: () => {
                        console.log("🔌 WebSocket disconnected");
                        setIsConnected(false);
                    },
                    onStompError: (frame) => {
                        console.error("🔌 STOMP error:", frame);
                        setError("WebSocket connection error");
                        setIsConnected(false);
                    },
                    onWebSocketError: (event) => {
                        console.error("🔌 WebSocket error:", event);
                        setError("WebSocket connection failed");
                        setIsConnected(false);
                    },
                });

                stompClient.activate();
            } catch (err) {
                console.error("🔌 Failed to create WebSocket connection:", err);
                setError("Failed to connect to WebSocket");
                setIsConnected(false);
            }
        };

        connectWebSocket();

        // Cleanup function
        return () => {
            if (stompClient) {
                stompClient.deactivate();
                stompClient = null;
            }
            setIsConnected(false);
        };
    }, [jwtToken]);

    // No polling/manual fetches needed!

    return {
        unreadCount,
        notifications,
        isConnected,
        isLoading,
        error,
        // fetchUnreadCount, // No longer needed
        // fetchRecentNotifications, // No longer needed
        // markAllAsRead, // You can keep this if you want to support marking as read via REST
        // markAsRead,
    };
} 