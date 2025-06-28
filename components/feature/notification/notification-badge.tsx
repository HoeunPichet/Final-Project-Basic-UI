"use client";

import { Bell } from "lucide-react";
import { useNotificationContext } from "./notification-provider";
import { useEffect, useRef } from "react";

export function NotificationBadge({ className = "" }: { className?: string }) {
    const { unreadCount, isConnected, hasInitialData, fetchUnreadCount, subscribeToCountUpdates } = useNotificationContext();
    const displayCount = unreadCount > 99 ? "99+" : unreadCount.toString();
    const hasRequestedRef = useRef(false);

    // Auto-request unread count when connected (only once)
    useEffect(() => {
        if (isConnected && !hasRequestedRef.current) {
            console.log("🔄 Auto-requesting unread count...");
            hasRequestedRef.current = true;
            fetchUnreadCount();
            subscribeToCountUpdates();
        }
    }, [isConnected]); // Removed function dependencies

    return (
        <div className={`relative w-fit pt-1 cursor-pointer ${className}`}>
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
        </div>
    );
} 