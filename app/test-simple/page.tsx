"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useNotificationsSimple } from "@/hooks/use-notifications-simple";
import { apiRequestClient } from "@/utils/api-client";
import { NotificationProvider } from "@/components/feature/notification/notification-provider";

function SimpleTest() {
    const { data: session } = useSession();
    const jwtToken = session?.accessToken;
    
    const { 
        unreadCount, 
        notifications,
        isConnected, 
        isLoading,
        error, 
        fetchUnreadCount,
        fetchRecentNotifications,
        markAllAsRead,
        markAsRead
    } = useNotificationsSimple(jwtToken || "");

    // Test functions
    const testBackendConnection = async () => {
        console.log("🧪 Testing backend connection...");
        try {
            const response = await apiRequestClient(
                "/notification/realtime/count",
                jwtToken || "",
                { method: "GET" }
            );
            console.log("✅ Backend connection successful:", response);
        } catch (err) {
            console.error("❌ Backend connection failed:", err);
        }
    };

    const testWebSocketConnection = () => {
        console.log("🔌 Testing WebSocket connection...");
        console.log("WebSocket status:", isConnected ? "Connected" : "Disconnected");
        console.log("JWT Token available:", !!jwtToken);
    };

    const testNotificationCount = async () => {
        console.log("🔢 Testing notification count...");
        await fetchUnreadCount();
    };

    const testSendNotification = async () => {
        console.log("📤 Testing send notification...");
        try {
            const response = await apiRequestClient(
                "/notification/test",
                jwtToken || "",
                {
                    method: "POST",
                    body: {
                        title: "Test Notification",
                        description: "This is a test notification from the frontend",
                        type: "TEST"
                    }
                }
            );
            console.log("✅ Test notification sent:", response);
        } catch (err) {
            console.error("❌ Failed to send test notification:", err);
        }
    };

    // Test URL construction
    const testUrlConstruction = () => {
        console.log("🔧 Testing URL construction...");
        
        // Test API URL
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1';
        console.log("API URL:", apiUrl);
        
        // Test WebSocket URL construction
        const baseUrl = apiUrl.replace('/api/v1', '');
        const wsUrl = `${baseUrl}/ws`;
        console.log("WebSocket URL:", wsUrl);
        
        // Test SockJS compatibility
        console.log("SockJS compatible:", wsUrl.startsWith('http'));
        
        return { apiUrl, wsUrl, sockjsCompatible: wsUrl.startsWith('http') };
    };

    return (
        <div className="container mx-auto p-6 max-w-4xl">
            <h1 className="text-3xl font-bold mb-6">🔧 Notification System Test (Simple)</h1>
            
            {/* Session Info */}
            <div className="bg-yellow-50 p-4 rounded-lg mb-6">
                <h3 className="font-semibold text-yellow-800 mb-2">🔑 Session Information</h3>
                <div className="space-y-1 text-sm text-yellow-700">
                    <p><strong>Session Status:</strong> {session ? 'Authenticated' : 'Not authenticated'}</p>
                    <p><strong>JWT Token:</strong> {jwtToken ? 'Available' : 'Not available'}</p>
                    <p><strong>User:</strong> {session?.user?.email || 'Not available'}</p>
                </div>
            </div>
            
            {/* Status Display */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-white p-4 rounded-lg shadow">
                    <h3 className="font-semibold text-gray-700">Unread Count</h3>
                    <p className="text-2xl font-bold text-blue-600">{unreadCount}</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow">
                    <h3 className="font-semibold text-gray-700">Connection Status</h3>
                    <p className={`text-lg font-semibold ${isConnected ? 'text-green-600' : 'text-red-600'}`}>
                        {isConnected ? '🟢 Connected' : '🔴 Disconnected'}
                    </p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow">
                    <h3 className="font-semibold text-gray-700">Error Status</h3>
                    <p className={`text-sm ${error ? 'text-red-600' : 'text-green-600'}`}>
                        {error || 'No errors'}
                    </p>
                </div>
            </div>

            {/* URL Construction Test */}
            <div className="bg-white p-6 rounded-lg shadow mb-6">
                <h2 className="text-xl font-semibold mb-4">🔧 URL Construction Test</h2>
                <button 
                    onClick={testUrlConstruction}
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4"
                >
                    Test URL Construction
                </button>
                <p className="text-sm text-gray-600">
                    Check browser console for URL construction details
                </p>
            </div>

            {/* Test Buttons */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                <button 
                    onClick={testBackendConnection}
                    className="bg-green-500 text-white p-4 rounded-lg hover:bg-green-600 transition-colors"
                >
                    🧪 Test Backend Connection
                </button>
                
                <button 
                    onClick={testWebSocketConnection}
                    className="bg-purple-500 text-white p-4 rounded-lg hover:bg-purple-600 transition-colors"
                >
                    🔌 Test WebSocket Connection
                </button>
                
                <button 
                    onClick={testNotificationCount}
                    className="bg-blue-500 text-white p-4 rounded-lg hover:bg-blue-600 transition-colors"
                >
                    🔢 Test Notification Count
                </button>
                
                <button 
                    onClick={testSendNotification}
                    className="bg-red-500 text-white p-4 rounded-lg hover:bg-red-600 transition-colors"
                >
                    📤 Test Send Notification
                </button>
            </div>

            {/* Notifications List */}
            <div className="bg-white p-6 rounded-lg shadow mb-6">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">📋 Recent Notifications</h2>
                    <button 
                        onClick={markAllAsRead}
                        className="bg-gray-500 text-white px-3 py-1 rounded text-sm hover:bg-gray-600"
                    >
                        Mark All Read
                    </button>
                </div>
                {isLoading ? (
                    <p className="text-gray-500">Loading notifications...</p>
                ) : notifications.length > 0 ? (
                    <div className="space-y-2">
                        {notifications.map((notification) => (
                            <div 
                                key={notification.id} 
                                className={`p-3 rounded border ${notification.isRead ? 'bg-gray-50' : 'bg-blue-50'}`}
                            >
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h4 className="font-medium">{notification.title}</h4>
                                        <p className="text-sm text-gray-600">{notification.description}</p>
                                        <p className="text-xs text-gray-500">{notification.time}</p>
                                    </div>
                                    {!notification.isRead && (
                                        <button 
                                            onClick={() => markAsRead(notification.id)}
                                            className="text-blue-600 text-sm hover:text-blue-800"
                                        >
                                            Mark Read
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-gray-500">No notifications found</p>
                )}
            </div>

            {/* Debug Information */}
            <div className="bg-gray-100 p-6 rounded-lg">
                <h2 className="text-xl font-semibold mb-4">🐛 Debug Information</h2>
                <div className="space-y-2 text-sm">
                    <p><strong>Environment:</strong> {process.env.NODE_ENV}</p>
                    <p><strong>API URL:</strong> {process.env.NEXT_PUBLIC_API_URL || 'Not set (using default)'}</p>
                    <p><strong>Browser:</strong> {typeof window !== 'undefined' ? 'Available' : 'Not available'}</p>
                </div>
            </div>

            {/* Instructions */}
            <div className="mt-6 bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-800 mb-2">📋 Instructions</h3>
                <ol className="list-decimal list-inside space-y-1 text-sm text-blue-700">
                    <li>Check the session information above</li>
                    <li>Check the status indicators</li>
                    <li>Click "Test URL Construction" to verify URLs</li>
                    <li>Test backend connectivity first</li>
                    <li>Test WebSocket connection</li>
                    <li>Check browser console for detailed logs</li>
                    <li>Report any errors for debugging</li>
                </ol>
            </div>
        </div>
    );
}

export default function SimpleTestPage() {
    return (
        <NotificationProvider>
            <SimpleTest />
        </NotificationProvider>
    );
} 