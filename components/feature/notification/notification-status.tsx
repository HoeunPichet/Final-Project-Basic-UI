"use client";

import { SmsStar } from "iconsax-reactjs";
import { useNotificationContext } from "./notification-provider-client";

interface NotificationStatusProps {
    onMarkAllAsRead?: () => void;
    className?: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    showConnectionStatus?: any;
}

export function NotificationStatus({
    onMarkAllAsRead,
    className = "",
}: NotificationStatusProps) {
    const { unreadCount, markAllAsRead, error } = useNotificationContext();

    const handleMarkAllAsRead = async () => {
        try {
            await markAllAsRead();
            onMarkAllAsRead?.();
        } catch (error) {
            console.error("Failed to mark all as read:", error);
        }
    };

    return (
        <div
            className={`flex justify-between w-full items-center px-5 ${className}`}
        >
            <div className="flex items-center gap-3">
                <h2 className="text-xl text-grey-900 font-semibold">
                    Notifications
                </h2>
            </div>

            {error && (
                <div className="text-xs text-red-600 bg-red-50 px-2 py-1 rounded">
                    {error}
                </div>
            )}
            {unreadCount > 0 && (
                <button
                    onClick={handleMarkAllAsRead}
                    className="cursor-pointer flex items-center gap-2 group hover:bg-grey-100 px-3 py-2 rounded-md transition-colors"
                    title="Mark all as read"
                >
                    <SmsStar size={18} className="[&>*]:stroke-primary-700" />
                    <span className="text-p1 text-primary-700 group-hover:text-primary-800">
                        Mark as read
                    </span>
                </button>
            )}
        </div>
    );
}
