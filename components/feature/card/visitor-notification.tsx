"use client";

import {
    HeartTick,
    ShopAdd,
    Warning2,
    NotificationBing,
} from "iconsax-reactjs";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import React from "react";
import type { Notification } from "@/hooks/use-notifications";
import { useNotificationContext } from "../notification/notification-provider-client";
import { formatNotificationTime } from "@/utils/format";
import relativeTime from "dayjs/plugin/relativeTime";
import dayjs from "dayjs";

// Initialize dayjs plugin once
dayjs.extend(relativeTime);

export const VisitorNotification: React.FC<{ mark: boolean }> = ({ mark }) => {
    const {
        notifications,
        isLoading,
        error,
        isConnected,
        markAsRead,
        fetchRecentNotifications,
        subscribeToAllNotifications,
    } = useNotificationContext();

    const hasRequestedRef = useRef(false);
    const router = useRouter();

    // Auto-request notifications when connected (only once)
    useEffect(() => {
        if (
            isConnected &&
            notifications.length === 0 &&
            !hasRequestedRef.current
        ) {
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

    const handleNotificationClick = async (notification: Notification) => {
        try {
            if (notification.redirectLink) {
                router.push(notification.redirectLink); // Route immediately
            }
            if (!notification.isRead) {
                setTimeout(() => {
                    markAsRead(notification.id);
                }, 0);
            }
        } catch (error) {
            console.error(
                "❌ Error handling visitor notification click:",
                error
            );
        }
    };

    const getNotificationIcon = (type: string) => {
        switch (type) {
            case "register":
                return (
                    <ShopAdd
                        size={22}
                        className="[&>*]:stroke-primary-700 shrink-0"
                    />
                );
            case "warning":
                return (
                    <Warning2
                        size={22}
                        className="[&>*]:stroke-primary-700 shrink-0"
                    />
                );
            case "event":
                return (
                    <HeartTick
                        size={22}
                        className="[&>*]:stroke-primary-700 shrink-0"
                    />
                );
            default:
                return (
                    <ShopAdd
                        size={22}
                        className="[&>*]:stroke-primary-700 shrink-0"
                    />
                );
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
                    key={notification.id}
                    className={`px-6 py-4 rounded border-b border-b-grey-100 relative cursor-pointer transition-colors duration-200 hover:bg-grey-50 ${
                        !notification.isRead ? "bg-grey-50" : ""
                    }`}
                    onClick={() => handleNotificationClick(notification)}
                >
                    {/* Unread indicator */}
                    {!notification.isRead && (
                        <>
                            <div className="absolute top-0 left-0 w-1 rounded-tl rounded-bl h-full bg-primary-700"></div>
                            <div className="absolute top-3 right-3 w-2.5 h-2.5 rounded-full bg-primary-700"></div>
                        </>
                    )}

                    <div className="flex items-center gap-5">
                        {getNotificationIcon(notification.type)}
                        <div className="flex flex-col gap-1 flex-1">
                            <p className="text-p2 line-clamp-1 font-medium">
                                {notification.title}
                            </p>
                            <p className="text-p3 text-grey-900 line-clamp-2">
                                {notification.description}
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
