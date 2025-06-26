"use client";

import { NotificationProvider } from "@/components/feature/notification/notification-provider";
import { NotificationDrawer } from "@/components/feature/notification/notification-drawer";
import { WebSocketDebug } from "@/components/feature/notification/websocket-debug";
import { BackendTest } from "@/components/feature/notification/backend-test";
import { useNotificationContext } from "@/components/feature/notification/notification-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

function NotificationTestContent() {
    const { 
        unreadCount, 
        notifications, 
        isConnected, 
        isLoading, 
        error,
        fetchUnreadCount,
        fetchRecentNotifications,
        markAllAsRead 
    } = useNotificationContext();

    return (
        <div className="container mx-auto p-8 space-y-8">
            <div className="text-center">
                <h1 className="text-3xl font-bold mb-4">Notification System Test</h1>
                <p className="text-grey-600 mb-8">
                    Test the complete notification system with WebSocket and REST API integration
                </p>
            </div>

            {/* Status Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Connection Status</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className={`text-2xl font-bold ${
                            isConnected ? "text-green-600" : "text-red-600"
                        }`}>
                            {isConnected ? "Connected" : "Disconnected"}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Unread Count</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-primary-700">
                            {unreadCount}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Total Notifications</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-grey-700">
                            {notifications.length}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Loading State</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className={`text-2xl font-bold ${
                            isLoading ? "text-yellow-600" : "text-grey-600"
                        }`}>
                            {isLoading ? "Loading" : "Ready"}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Error Display */}
            {error && (
                <Card className="border-red-200 bg-red-50">
                    <CardHeader>
                        <CardTitle className="text-red-700">Error</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-red-600">{error}</p>
                    </CardContent>
                </Card>
            )}

            {/* Action Buttons */}
            <Card>
                <CardHeader>
                    <CardTitle>Actions</CardTitle>
                    <CardDescription>
                        Test the notification system functionality
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap gap-4">
                        <Button 
                            onClick={fetchUnreadCount}
                            variant="outline"
                        >
                            Refresh Count
                        </Button>
                        <Button 
                            onClick={fetchRecentNotifications}
                            variant="outline"
                        >
                            Refresh Notifications
                        </Button>
                        <Button 
                            onClick={markAllAsRead}
                            variant="outline"
                            disabled={unreadCount === 0}
                        >
                            Mark All as Read
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Notification List Preview */}
            <Card>
                <CardHeader>
                    <CardTitle>Recent Notifications</CardTitle>
                    <CardDescription>
                        Latest notifications from the system
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div className="space-y-4">
                            {[...Array(3)].map((_, i) => (
                                <div key={i} className="animate-pulse">
                                    <div className="h-4 bg-grey-200 rounded w-3/4 mb-2"></div>
                                    <div className="h-3 bg-grey-200 rounded w-full mb-1"></div>
                                    <div className="h-3 bg-grey-200 rounded w-1/2"></div>
                                </div>
                            ))}
                        </div>
                    ) : notifications.length === 0 ? (
                        <p className="text-grey-500 text-center py-8">
                            No notifications available
                        </p>
                    ) : (
                        <div className="space-y-4 max-h-96 overflow-y-auto">
                            {notifications.slice(0, 5).map((notification) => (
                                <div 
                                    key={notification.id}
                                    className={`p-4 rounded-lg border ${
                                        notification.isRead ? "bg-grey-50" : "bg-blue-50"
                                    }`}
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <h4 className="font-medium text-grey-900">
                                                {notification.title}
                                            </h4>
                                            <p className="text-sm text-grey-600 mt-1">
                                                {notification.description}
                                            </p>
                                            <p className="text-xs text-grey-500 mt-2">
                                                {notification.time}
                                            </p>
                                        </div>
                                        {!notification.isRead && (
                                            <div className="w-3 h-3 bg-blue-500 rounded-full ml-2"></div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Environment Info */}
            <Card>
                <CardHeader>
                    <CardTitle>Environment Configuration</CardTitle>
                    <CardDescription>
                        Current environment settings
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-2 text-sm">
                        <div>
                            <span className="font-medium">API URL:</span>{" "}
                            {process.env.NEXT_PUBLIC_API_URL || "Not set"}
                        </div>
                        <div>
                            <span className="font-medium">WebSocket URL:</span>{" "}
                            {process.env.NEXT_PUBLIC_API_URL 
                                ? process.env.NEXT_PUBLIC_API_URL.replace('http', 'ws').replace('https', 'wss') + '/ws'
                                : 'ws://localhost:8080/ws'
                            }
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Notification Drawer Test */}
            <Card>
                <CardHeader>
                    <CardTitle>Notification Drawer Test</CardTitle>
                    <CardDescription>
                        Test the complete notification drawer component
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex justify-center">
                        <NotificationDrawer />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

export default function NotificationTestPage() {
    return (
        <NotificationProvider>
            <NotificationTestContent />
            <WebSocketDebug show={true} />
            <BackendTest show={true} />
        </NotificationProvider>
    );
} 