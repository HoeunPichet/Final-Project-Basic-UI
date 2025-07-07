"use client";

import { ProfileCircle, Warning2, NotificationBing } from "iconsax-reactjs";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import type { Notification } from "@/hooks/use-notifications";
import { useNotificationContext } from "../notification/notification-provider-client";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

// Initialize dayjs plugin once
dayjs.extend(relativeTime);

export const AdminNotification: React.FC<{ mark: boolean }> = ({ mark }) => {
    const {
        notifications,
        isLoading,
        error,
        isConnected,
        markAsRead,
        fetchRecentNotifications,
        subscribeToAllNotifications,
    } = useNotificationContext();

    const router = useRouter();
    const hasRequestedRef = useRef(false);

    // Auto-request notifications when connected (only once)
    useEffect(() => {
        if (
            isConnected &&
            notifications.length === 0 &&
            !hasRequestedRef.current
        ) {
            hasRequestedRef.current = true;
            fetchRecentNotifications();
            subscribeToAllNotifications();
        }
    }, [
        isConnected,
        notifications.length,
        fetchRecentNotifications,
        subscribeToAllNotifications,
    ]);

    // Mark all as read when mark prop changes
    useEffect(() => {
        if (mark && notifications.length > 0) {
            notifications.forEach((notification) => {
                if (!notification.isRead) {
                    markAsRead(notification.id);
                }
            });
        }
    }, [mark, notifications, markAsRead]);

    // Enhanced time formatting function
    const formatNotificationTime = (
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        createdAt: string | number | Date | any[] | null | undefined
    ): string => {
        if (!createdAt) return "Just now";

        let dateStr = "";

        if (typeof createdAt === "string") {
            // Truncate microseconds beyond milliseconds
            dateStr = createdAt.replace(/(\.\d{3})\d*/, "$1");
        } else if (Array.isArray(createdAt)) {
            // Handle array format: [year, month, day, hour, minute, second, ms]
            const [
                year,
                month,
                day,
                hour = 0,
                minute = 0,
                second = 0,
                millisecond = 0,
            ] = createdAt;
            const date = new Date(
                Date.UTC(
                    year,
                    month - 1,
                    day,
                    hour,
                    minute,
                    second,
                    millisecond
                )
            );
            dateStr = date.toISOString();
        } else if (createdAt instanceof Date) {
            dateStr = createdAt.toISOString();
        } else if (typeof createdAt === "number") {
            dateStr = new Date(createdAt).toISOString();
        } else {
            return "Just now";
        }

        const parsedDate = dayjs(dateStr);
        return parsedDate.isValid() ? parsedDate.fromNow() : "Just now";
    };

    const handleNotificationClick = async (notification: Notification) => {
        try {
            if (notification.redirectLink) {
                router.push(notification.redirectLink);
            }
            if (!notification.isRead) {
                requestAnimationFrame(() => {
                    markAsRead(notification.id);
                });
            }
        } catch (error) {
            console.error("Error handling notification click", error);
        }
    };

    if (isLoading) {
        return (
            <div className="grid w-full px-5 gap-1 max-h-screen overflow-auto hidden-scroll">
                {[...Array(5)].map((_, index) => (
                    <div
                        key={`loading-skeleton-${index}`}
                        className="px-6 py-4 rounded border-b border-b-grey-100 animate-pulse"
                    >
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
            <div className="flex flex-col items-center justify-center p-8">
                <div className="text-red-500 mb-4">
                    <Warning2 size={48} />
                </div>
                <p className="text-grey-600 text-center mb-4">{error}</p>
                <div className="flex flex-col gap-2 text-sm text-grey-500">
                    <p>
                        Connection Status:{" "}
                        {isConnected ? "Connected" : "Disconnected"}
                    </p>
                </div>
            </div>
        );
    }

    if (!isConnected) {
        return (
            <div className="flex flex-col items-center justify-center p-8">
                <div className="text-orange-500 mb-4">
                    <Warning2 size={48} />
                </div>
                <p className="text-grey-600 text-center mb-4">
                    Connecting to notification service...
                </p>
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-700"></div>
            </div>
        );
    }

    if (notifications.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center p-8">
                <div className="text-grey-400 mb-4">
                    <NotificationBing size={48} />
                </div>
                <p className="text-grey-600 text-center">
                    No notifications yet
                </p>
                <p className="text-grey-500 text-sm mt-2">
                    You&apos;re all caught up!
                </p>
            </div>
        );
    }

    return (
        <div className="grid w-full px-5 gap-1 max-h-screen overflow-auto hidden-scroll">
            {notifications.map((notification) => (
                <div
                    key={notification.id || notification.notificationId}
                    className={`px-6 py-4 rounded border-b border-b-grey-100 relative cursor-pointer transition-colors duration-200 hover:bg-grey-50 ${
                        !notification.isRead ? "bg-grey-50" : ""
                    }`}
                    onClick={() => handleNotificationClick(notification)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Notification: ${notification.title}`}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            handleNotificationClick(notification);
                        }
                    }}
                >
                    {/* Unread indicator */}
                    {!notification.isRead && (
                        <>
                            <div className="absolute top-0 left-0 w-1 rounded-tl rounded-bl h-full bg-primary-700"></div>
                            <div
                                className="absolute top-3 right-3 w-2.5 h-2.5 rounded-full bg-primary-700"
                                aria-label="Unread notification"
                            ></div>
                        </>
                    )}

                    <div className="flex items-center gap-5">
                        <ProfileCircle
                            size={22}
                            className="[&>*]:stroke-primary-700 shrink-0"
                        />
                        <div className="flex flex-col gap-1 flex-1">
                            <p className="text-p2 line-clamp-1 font-medium">
                                {notification.title}
                            </p>
                            <p className="text-p3 text-grey-900 line-clamp-2">
                                {notification.description ||
                                    notification.message}
                            </p>
                            <p className="text-c2 text-grey-500">
                                {formatNotificationTime(
                                    notification.createdAt || ""
                                )}
                            </p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};
