"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useNotifications, Notification } from "@/hooks/use-notifications";
import { useSession } from "next-auth/react";

interface NotificationContextType {
    unreadCount: number;
    notifications: Notification[];
    isConnected: boolean;
    isLoading: boolean;
    error: string | null;
    markAllAsRead: () => Promise<void>;
    markAsRead: (notificationId: number) => Promise<void>;
    fetchRecentNotifications: () => Promise<void>;
    fetchUnreadCount: () => Promise<void>;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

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
    const [isInitialized, setIsInitialized] = useState(false);
    const { data: session, status } = useSession();

    // Get JWT token from session
    useEffect(() => {
        if (status === "loading") return; // Still loading session
        
        if (status === "authenticated") {
            // Try different possible token locations based on auth structure
            const token = 
                session?.user?.payload?.token || // From credentials login
                (session as any)?.accessToken || // From session accessToken
                session?.user?.accessToken; // Alternative location
            
            if (token) {
                setJwtToken(token);
            } else {
                setJwtToken(""); // No token available
            }
        } else {
            setJwtToken(""); // No token available
        }
        
        setIsInitialized(true);
    }, [session, status]);

    const notificationHook = useNotifications(jwtToken);

    const contextValue: NotificationContextType = {
        ...notificationHook,
        markAllAsRead: (notificationHook as any).markAllAsRead || (async () => {}),
        markAsRead: (notificationHook as any).markAsRead || (async (_id: number) => {}),
        fetchRecentNotifications: (notificationHook as any).fetchRecentNotifications || (async () => {}),
        fetchUnreadCount: (notificationHook as any).fetchUnreadCount || (async () => {}),
    };

    // Don't render children until we've checked for the token
    if (!isInitialized) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-700"></div>
            </div>
        );
    }

    return (
        <NotificationContext.Provider value={contextValue}>
            {children}
        </NotificationContext.Provider>
    );
}

export function NotificationProvider({ children }: NotificationProviderProps) {
    return <NotificationProviderContent>{children}</NotificationProviderContent>;
}
