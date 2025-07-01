"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useNotifications, Notification } from "@/hooks/use-notifications";
import { useSession } from "next-auth/react";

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

interface NotificationProviderProps {
    children: React.ReactNode;
}

function NotificationProviderContent({ children }: NotificationProviderProps) {
    const [jwtToken, setJwtToken] = useState<string>("");
    const { data: session, status } = useSession();

    // Get JWT token from session
    useEffect(() => {
        if (status === "loading") {
            const timeout = setTimeout(() => {
                setJwtToken("");
            }, 3000); // 3 second timeout
            
            return () => clearTimeout(timeout);
        }

        const token =
            session?.user?.payload?.token || // Most common for your backend
            session?.user?.accessToken;

        if (token) {
            setJwtToken(token);
        } else {
            setJwtToken("");
        }
    }, [session, status]);

    const notificationHook = useNotifications(jwtToken);

    const contextValue: NotificationContextType = {
        ...notificationHook,
        sendMessage: notificationHook.sendMessage,
    };

    // Don't render children until we've checked for the token and authentication
    if (status === "loading") {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-700 mx-auto mb-4"></div>
                </div>
            </div>
        );
    }

    if (status === "unauthenticated" || !jwtToken) {
        // Provide a dummy context so the hook does not throw
        const dummyContext: NotificationContextType = {
            unreadCount: 0,
            notifications: [],
            isConnected: false,
            isLoading: false,
            hasInitialData: false,
            error: null,
            markAllAsRead: async () => {},
            markAsRead: async () => {},
            fetchRecentNotifications: () => {},
            fetchUnreadCount: () => {},
            requestUnreadCount: () => {},
            requestRecentNotifications: () => {},
            subscribeToCountUpdates: () => {},
            subscribeToAllNotifications: () => {},
            sendMessage: () => {},
        };
        return (
            <NotificationContext.Provider key={jwtToken || 'no-jwt'} value={dummyContext}>
                {children}
            </NotificationContext.Provider>
        );
    }

    return (
        <NotificationContext.Provider key={jwtToken} value={contextValue}>
            {children}
        </NotificationContext.Provider>
    );
}

export function NotificationProvider({ children }: NotificationProviderProps) {
    return (
        <NotificationProviderContent>{children}</NotificationProviderContent>
    );
}
