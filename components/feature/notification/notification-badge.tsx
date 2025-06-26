"use client";

import { Bell } from "lucide-react";
import { useNotificationContext } from "./notification-provider";

export function NotificationBadge({ className = "" }: { className?: string }) {
    const { unreadCount } = useNotificationContext();
    const displayCount = unreadCount > 99 ? "99+" : unreadCount.toString();

    return (
        <div className={`relative w-fit pt-1 cursor-pointer ${className}`}>
            <Bell className="h-6 w-6" />
            {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-4 text-xs rounded-full px-1 text-white bg-primary-700 min-w-[20px] text-center">
                    {displayCount}
                </span>
            )}
        </div>
    );
} 