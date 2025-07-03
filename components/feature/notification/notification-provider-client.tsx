"use client";
import React, { createContext, useContext } from "react";
import { useNotifications, Notification } from "@/hooks/use-notifications";

interface NotificationContextType {
    unreadCount: number;
    notifications: Notification[];
    isConnected: boolean;
    isLoading: boolean;
    hasInitialData: boolean;
    error: string | null;
    markAllAsRead: () => Promise<void>;
    markAsRead: (notificationId: number) => Promise<void>;
    fetchRecentNotifications: () => void;
    fetchUnreadCount: () => void;
    requestUnreadCount: () => void;
    requestRecentNotifications: () => void;
    subscribeToCountUpdates: () => void;
    subscribeToAllNotifications: () => void;
    sendMessage: (msg: object) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(
    undefined
);

export function useNotificationContext() {
    const context = useContext(NotificationContext);
    if (context === undefined) {
        throw new Error(
            "useNotificationContext must be used within a NotificationProvider"
        );
    }
    return context;
}

interface NotificationProviderClientProps {
    jwtToken: string;
    initialNotifications: Notification[];
    initialUnreadCount: number;
    children: React.ReactNode;
}

export default function NotificationProviderClient({
    jwtToken,
    initialNotifications,
    initialUnreadCount,
    children,
}: NotificationProviderClientProps) {
    const notificationHook = useNotifications(jwtToken, initialNotifications, initialUnreadCount);

    const contextValue: NotificationContextType = {
        ...notificationHook,
        fetchUnreadCount: () => {},
        fetchRecentNotifications: () => {},
        sendMessage: notificationHook.sendMessage,
    };

    return (
        <NotificationContext.Provider value={contextValue}>
            {children}
        </NotificationContext.Provider>
    );
} 