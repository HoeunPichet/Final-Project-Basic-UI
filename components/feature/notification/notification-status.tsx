"use client";

import { SmsStar, Wifi, WifiSquare } from "iconsax-reactjs";
import { useNotificationContext } from "./notification-provider";

interface NotificationStatusProps {
    onMarkAllAsRead?: () => void;
    className?: string;
    showConnectionStatus?: boolean;
}

export function NotificationStatus({ 
    onMarkAllAsRead,
    className = "",
    showConnectionStatus = true 
}: NotificationStatusProps) {
    const { 
        unreadCount, 
        isConnected, 
        markAllAsRead,
        error 
    } = useNotificationContext();

    const handleMarkAllAsRead = async () => {
        try {
            await markAllAsRead();
            onMarkAllAsRead?.();
        } catch (error) {
            console.error("Failed to mark all as read:", error);
        }
    };

    return (
        <div className={`flex justify-between w-full items-center px-5 ${className}`}>
            <div className="flex items-center gap-3">
                <h2 className="text-xl text-grey-900 font-semibold">
                    Notifications
                </h2>
                
                {showConnectionStatus && (
                    <div className="flex items-center gap-2">
                        {isConnected ? (
                            <div className="flex items-center gap-1 text-green-600">
                                <Wifi size={16} />
                                <span className="text-xs">Connected</span>
                            </div>
                        ) : (
                            <div className="flex items-center gap-1 text-red-600">
                                <WifiSquare size={16} />
                                <span className="text-xs">Disconnected</span>
                            </div>
                        )}
                    </div>
                )}
            </div>

            <div className="flex items-center gap-3">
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
        </div>
    );
} 