"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useNotificationsSimple, Notification } from "@/hooks/use-notifications-simple";
import { useSession } from "next-auth/react";

interface SessionUser {
    payload?: {
        token?: string;
    };
    accessToken?: string;
}

interface ExtendedSession {
    user?: SessionUser;
    accessToken?: string;
}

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
        throw new Error("useNotificationContext must be used within a NotificationProvider");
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
        console.log("NotificationProvider: Session status:", status);
        console.log("NotificationProvider: Session data:", session);
        
        if (status === "loading") {
            console.log("NotificationProvider: Still loading session");
            return; // Still loading session
        }
        
        if (status === "authenticated") {
            const extendedSession = session as ExtendedSession;
            // Try different possible token locations based on auth structure
            const token = 
                extendedSession.user?.payload?.token || // From credentials login
                extendedSession.accessToken || // From session accessToken
                extendedSession.user?.accessToken; // Alternative location
            
            console.log("NotificationProvider: Token found:", token ? "Yes" : "No");
            console.log("NotificationProvider: Token location:", 
                extendedSession.user?.payload?.token ? 'payload.token' : 
                extendedSession.accessToken ? 'session.accessToken' : 
                extendedSession.user?.accessToken ? 'user.accessToken' : 'none'
            );
            
            if (token) {
                setJwtToken(token);
            } else {
                setJwtToken(""); // No token available
            }
        } else {
            console.log("NotificationProvider: Not authenticated");
            setJwtToken(""); // No token available
        }
        
        setIsInitialized(true);
    }, [session, status]);

    const notificationHook = useNotificationsSimple(jwtToken);

    const contextValue: NotificationContextType = {
        ...notificationHook,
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

// Client-only wrapper to prevent SSR issues
export function NotificationProvider({ children }: NotificationProviderProps) {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    if (!isClient) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-700"></div>
            </div>
        );
    }

    return <NotificationProviderContent>{children}</NotificationProviderContent>;
} 