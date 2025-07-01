"use client";

import { Notification } from "@/hooks/use-notifications";
import { ProfileCircle, Warning2, Ticket, ArchiveAdd, TickCircle, HeartTick, ShopAdd, NotificationBing } from "iconsax-reactjs";
import { useRouter } from "next/navigation";
import { formatDistanceToNow } from "date-fns";
import { useNotificationContext } from "./notification-provider-client";

interface NotificationListProps {
    className?: string;
    maxHeight?: string;
}

function getNotificationIcon(type: string) {
    switch (type) {
        case "new":
        case "register":
            return <ProfileCircle size={22} className="[&>*]:stroke-primary-700 shrink-0" />;
        case "warning":
            return <Warning2 size={22} className="[&>*]:stroke-primary-700 shrink-0" />;
        case "ticket":
        case "booking":
            return <Ticket size={22} className="[&>*]:stroke-primary-700 shrink-0" />;
        case "request":
        case "tour":
            return <ArchiveAdd size={22} className="[&>*]:stroke-primary-700 shrink-0" />;
        case "paid":
        case "success":
            return <TickCircle size={22} className="[&>*]:stroke-primary-700 shrink-0" />;
        case "event":
            return <HeartTick size={22} className="[&>*]:stroke-primary-700 shrink-0" />;
        case "shop":
            return <ShopAdd size={22} className="[&>*]:stroke-primary-700 shrink-0" />;
        default:
            return <ProfileCircle size={22} className="[&>*]:stroke-primary-700 shrink-0" />;
    }
}

function NotificationItem({ notification, onMarkAsRead }: { 
    notification: Notification; 
    onMarkAsRead: (id: number) => void;
}) {
    const router = useRouter();
    const handleClick = () => {
        if (notification.redirectLink) {
            router.push(notification.redirectLink);
        }
        if (!notification.isRead) {
            setTimeout(() => {
                onMarkAsRead(notification.id);
            }, 0);
        }
    };
    return (
        <div 
            className={`px-6 py-4 rounded border-b border-b-grey-100 relative cursor-pointer transition-colors duration-200 hover:bg-grey-50 ${
                !notification.isRead ? "bg-grey-50" : ""
            }`}
            onClick={handleClick}
        >
            {/* Unread indicator */}
            {!notification.isRead && (
                <>
                    <div className="absolute top-0 left-0 w-1 rounded-tl rounded-bl h-full bg-primary-700"></div>
                    <div className="absolute top-3 right-3 w-2.5 h-2.5 rounded-full bg-primary-700"></div>
                </>
            )}
            
            <div className="flex items-center w-full gap-5">
                {getNotificationIcon(notification.type)}
                
                <div className="flex flex-col gap-1 flex-1">
                    <p className="text-p2 line-clamp-1 font-medium">
                        {notification.title}
                    </p>
                    <p className="text-p3 text-grey-900 line-clamp-2">
                        {notification.description}
                    </p>
                    <p className="text-c2 text-grey-500">
                        {notification.createdAt ? formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true }) : ""}
                    </p>
                </div>
            </div>
        </div>
    );
}

export function NotificationList({ className = "", maxHeight = "max-h-screen" }: NotificationListProps) {
    const { 
        notifications, 
        isLoading, 
        error, 
        isConnected,
        sendMessage
    } = useNotificationContext();

    // Manual refresh handler
    const handleRefresh = () => {
        if (sendMessage) {
            sendMessage({ action: "getNotificationHistory" });
        }
    };

    if (isLoading) {
        return (
            <div className={`grid w-full px-5 gap-1 ${maxHeight} overflow-auto hidden-scroll ${className}`}>
                {[...Array(5)].map((_, index) => (
                    <div key={index} className="px-6 py-4 rounded border-b border-b-grey-100 animate-pulse">
                        <div className="flex items-center gap-5">
                            <div className="w-6 h-6 bg-grey-200 rounded"></div>
                            <div className="flex flex-col gap-2 flex-1">
                                <div className="h-4 bg-grey-200 rounded w-3/4"></div>
                                <div className="h-3 bg-grey-200 rounded w-full"></div>
                                <div className="h-3 bg-grey-200 rounded w-1/2"></div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    if (error) {
        return (
            <div className={`flex flex-col items-center justify-center p-8 ${className}`}>
                <div className="text-red-500 mb-4">
                    <Warning2 size={48} />
                </div>
                <p className="text-grey-600 text-center mb-4">{error}</p>
                <div className="flex flex-col gap-2 text-sm text-grey-500">
                    <p>Connection Status: {isConnected ? 'Connected' : 'Disconnected'}</p>
                </div>
                <button 
                    onClick={handleRefresh}
                    className="px-4 py-2 bg-primary-700 text-white rounded-md hover:bg-primary-800 transition-colors mt-4"
                >
                    Retry
                </button>
            </div>
        );
    }

    if (!isConnected) {
        return (
            <div className={`flex flex-col items-center justify-center p-8 ${className}`}>
                <div className="text-orange-500 mb-4">
                    <Warning2 size={48} />
                </div>
                <p className="text-grey-600 text-center mb-4">Connecting to notification service...</p>
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-700"></div>
            </div>
        );
    }

    if (notifications.length === 0) {
        return (
            <div className={`flex flex-col items-center justify-center p-8 ${className}`}>
                <div className="text-grey-400 mb-4">
                    <NotificationBing size={48} />
                </div>
                <p className="text-grey-600 text-center">No notifications yet</p>
                <p className="text-grey-500 text-sm mt-2">You&apos;re all caught up!</p>
                <button 
                    onClick={handleRefresh}
                    className="px-4 py-2 bg-primary-700 text-white rounded-md hover:bg-primary-800 transition-colors mt-4"
                >
                    Refresh
                </button>
            </div>
        );
    }

    return (
        <div className={`grid w-full px-5 gap-1 ${maxHeight} overflow-auto hidden-scroll ${className}`}>
            <div className="flex justify-end pb-2">
                <button
                    onClick={handleRefresh}
                    className="px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                    Refresh
                </button>
            </div>
            {notifications.map((notification) => (
                <NotificationItem 
                    key={notification.id} 
                    notification={notification}
                    onMarkAsRead={() => {}}
                />
            ))}
        </div>
    );
} 