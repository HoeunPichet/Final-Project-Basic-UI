"use client";

import { Bell } from "lucide-react";
import { useEffect, useRef } from "react";
import { useNotificationContext } from "./notification-provider-client";

export function NotificationBadge({ className = "" }: { className?: string }) {
    const { unreadCount, isConnected, hasInitialData, fetchUnreadCount, subscribeToCountUpdates, error } = useNotificationContext();
    const displayCount = unreadCount > 99 ? "99+" : unreadCount.toString();
    const hasRequestedRef = useRef(false);

    // Auto-request unread count when connected (only once)
    useEffect(() => {
        if (isConnected && !hasRequestedRef.current) {
            hasRequestedRef.current = true;
            fetchUnreadCount();
            subscribeToCountUpdates();
        }
    }, [isConnected, fetchUnreadCount, subscribeToCountUpdates]);

    return (
        <div className={`relative w-fit pt-1 cursor-pointer ${className}`}>
            {/* Connection status dot */}
            <span
                style={{
                    position: "absolute",
                    left: -16,
                    top: 4,
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: isConnected ? "#22c55e" : "#ef4444",
                    display: "inline-block",
                }}
                title={isConnected ? "Connected" : "Disconnected"}
            />
            <Bell className="h-6 w-6" />
            {isConnected && !hasInitialData && (
                <span className="absolute -top-0.5 -right-4 text-xs rounded-full px-1 text-white bg-gray-500 min-w-[20px] text-center">
                    ...
                </span>
            )}
            {hasInitialData && unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-4 text-xs rounded-full px-1 text-white bg-primary-700 min-w-[20px] text-center">
                    {displayCount}
                </span>
            )}
            {/* Error message */}
            {error && (
                <span className="absolute left-8 top-0 text-xs text-red-600 bg-red-50 px-2 py-1 rounded shadow">
                    {error}
                </span>
            )}
        </div>
    );
} 