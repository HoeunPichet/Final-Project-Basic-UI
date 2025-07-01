"use client";

import { useState } from "react";
import { Settings } from "iconsax-reactjs";
import { useNotificationContext } from "./notification-provider-client";

interface WebSocketDebugProps {
    show?: boolean;
}

export function WebSocketDebug({ show = false }: WebSocketDebugProps) {
    const {
        unreadCount,
        notifications,
        isConnected,
        isLoading,
        error,
        fetchUnreadCount,
        fetchRecentNotifications,
        markAllAsRead,
    } = useNotificationContext();

    const [isExpanded, setIsExpanded] = useState(false);

    if (!show) return null;

    return (
        <div className="fixed bottom-4 left-4 z-50">
            <div
                className={`bg-white border border-grey-200 rounded-lg shadow-lg transition-all duration-300 ${
                    isExpanded ? "w-80" : "w-12"
                }`}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-3 border-b border-grey-200">
                    <div className="flex items-center gap-2">
                        <div
                            className={`w-3 h-3 rounded-full ${
                                isConnected ? "bg-green-500" : "bg-red-500"
                            }`}
                        />
                        <span className="text-sm font-medium">
                            WebSocket Debug
                        </span>
                    </div>
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="p-1 hover:bg-grey-100 rounded"
                    >
                        <Settings size={16} />
                    </button>
                </div>

                {/* Content */}
                {isExpanded && (
                    <div className="p-3 space-y-3">
                        {/* Connection Status */}
                        <div className="space-y-2">
                            <h4 className="text-sm font-medium">
                                Connection Status
                            </h4>
                            <div className="text-xs space-y-1">
                                <div>
                                    Status:{" "}
                                    {isConnected ? "Connected" : "Disconnected"}
                                </div>
                                <div>Loading: {isLoading ? "Yes" : "No"}</div>
                                {error && (
                                    <div className="text-red-600">
                                        Error: {error}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Data */}
                        <div className="space-y-2">
                            <h4 className="text-sm font-medium">Data</h4>
                            <div className="text-xs space-y-1">
                                <div>Unread Count: {unreadCount}</div>
                                <div>Notifications: {notifications.length}</div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="space-y-2">
                            <h4 className="text-sm font-medium">Actions</h4>
                            <div className="flex flex-wrap gap-2">
                                <button
                                    onClick={fetchUnreadCount}
                                    className="px-2 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600"
                                >
                                    Refresh Count
                                </button>
                                <button
                                    onClick={fetchRecentNotifications}
                                    className="px-2 py-1 text-xs bg-green-500 text-white rounded hover:bg-green-600"
                                >
                                    Refresh List
                                </button>
                                <button
                                    onClick={markAllAsRead}
                                    className="px-2 py-1 text-xs bg-orange-500 text-white rounded hover:bg-orange-600"
                                >
                                    Mark All Read
                                </button>
                            </div>
                        </div>

                        {/* Environment Info */}
                        <div className="space-y-2">
                            <h4 className="text-sm font-medium">Environment</h4>
                            <div className="text-xs space-y-1">
                                <div>
                                    API URL:{" "}
                                    {process.env.NEXT_PUBLIC_API_URL ||
                                        "Not set"}
                                </div>
                                <div>
                                    WebSocket URL:{" "}
                                    {process.env.NEXT_PUBLIC_API_URL
                                        ? process.env.NEXT_PUBLIC_API_URL.replace(
                                              "http",
                                              "ws"
                                          ).replace("https", "wss") + "/ws"
                                        : "ws://localhost:8080/ws"}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
