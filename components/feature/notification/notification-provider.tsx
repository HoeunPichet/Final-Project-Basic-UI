"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useNotifications, Notification } from "@/hooks/use-notifications";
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
    const [isInitialized, setIsInitialized] = useState(false);
    const [sessionTimeout, setSessionTimeout] = useState(false);
    const { data: session, status } = useSession();

    // Get JWT token from session
    useEffect(() => {
        console.log("🔍 NotificationProvider: Session status:", status);
        console.log("🔍 NotificationProvider: Session data:", session);
        console.log("🔍 NotificationProvider: isInitialized:", isInitialized);
        
        if (status === "loading") {
            console.log("⏳ NotificationProvider: Still loading session, waiting...");
            
            // Set a timeout to prevent infinite loading
            const timeout = setTimeout(() => {
                console.log("⚠️ NotificationProvider: Session loading timeout, proceeding anyway");
                setSessionTimeout(true);
                setIsInitialized(true);
            }, 3000); // 3 second timeout
            
            return () => clearTimeout(timeout);
        }

        console.log("✅ NotificationProvider: Session loading complete, processing...");

        if (status === "authenticated" && session) {
            const extendedSession = session as ExtendedSession;
            // Try different possible token locations based on auth structure
            const token =
                extendedSession.user?.payload?.token || // From credentials login
                extendedSession.accessToken || // From session accessToken
                extendedSession.user?.accessToken; // Alternative location

            console.log("🔍 NotificationProvider: Token found:", token ? "Yes" : "No");
            console.log("🔍 NotificationProvider: Token location:", 
                extendedSession.user?.payload?.token ? 'payload.token' : 
                extendedSession.accessToken ? 'session.accessToken' : 
                extendedSession.user?.accessToken ? 'user.accessToken' : 'none'
            );

            if (token) {
                console.log("✅ NotificationProvider: Setting JWT token");
                setJwtToken(token);
            } else {
                console.log("⚠️ NotificationProvider: No token available");
                setJwtToken(""); // No token available
            }
        } else {
            console.log("❌ NotificationProvider: Not authenticated");
            setJwtToken(""); // No token available
        }

        console.log("✅ NotificationProvider: Setting isInitialized to true");
        setIsInitialized(true);
    }, [session, status]);

    const notificationHook = useNotifications(jwtToken);

    const contextValue: NotificationContextType = {
        ...notificationHook,
    };

    console.log("🔍 NotificationProvider: Render state - isInitialized:", isInitialized, "status:", status, "timeout:", sessionTimeout);

    // Don't render children until we've checked for the token
    if (!isInitialized) {
        console.log("⏳ NotificationProvider: Showing loading spinner - not initialized yet");
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-700 mx-auto mb-4"></div>
                    {sessionTimeout && (
                        <p className="text-xs text-yellow-600 mt-2">Session timeout, proceeding anyway</p>
                    )}
                </div>
            </div>
        );
    }

    console.log("✅ NotificationProvider: Rendering children - initialization complete");
    return (
        <NotificationContext.Provider value={contextValue}>
            {children}
        </NotificationContext.Provider>
    );
}

export function NotificationProvider({ children }: NotificationProviderProps) {
    return (
        <NotificationProviderContent>{children}</NotificationProviderContent>
    );
}
