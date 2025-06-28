"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { apiRequest } from "@/utils/api";

interface BackendTestProps {
    show?: boolean;
}

interface TestResult {
    success: boolean;
    data?: unknown;
    error?: string;
    timestamp: string;
}

interface TestResults {
    [key: string]: TestResult;
}

export function BackendTest({ show = false }: BackendTestProps) {
    const [results, setResults] = useState<TestResults>({});
    const [isLoading, setIsLoading] = useState<Record<string, boolean>>({});

    const testEndpoint = async (name: string, endpoint: string, method: string = "GET", body?: Record<string, unknown>) => {
        setIsLoading(prev => ({ ...prev, [name]: true }));
        try {
            const response = await apiRequest(endpoint, {
                method: method as "GET" | "POST" | "PUT" | "DELETE" | "PATCH",
                body: body
            });
            setResults(prev => ({ 
                ...prev, 
                [name]: { 
                    success: true, 
                    data: response,
                    timestamp: new Date().toLocaleTimeString()
                } 
            }));
        } catch (error) {
            setResults(prev => ({ 
                ...prev, 
                [name]: { 
                    success: false, 
                    error: error instanceof Error ? error.message : String(error),
                    timestamp: new Date().toLocaleTimeString()
                } 
            }));
        } finally {
            setIsLoading(prev => ({ ...prev, [name]: false }));
        }
    };

    const testAllEndpoints = async () => {
        await Promise.all([
            testEndpoint("Unread Count", "/notification/realtime/count"),
            testEndpoint("Recent Notifications", "/notification/realtime/recent"),
            testEndpoint("Mark All Read", "/notification", "PATCH", { markAllAsRead: true }),
            testEndpoint("Mark Individual Read", "/notification/1", "PATCH", { isRead: true }),
        ]);
    };

    if (!show) return null;

    return (
        <div className="fixed bottom-4 right-4 z-50">
            <Card className="w-96 max-h-96 overflow-y-auto">
                <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Backend Test</CardTitle>
                    <CardDescription>
                        Test backend API endpoints
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {/* Environment Info */}
                    <div className="text-xs space-y-1 p-2 bg-grey-50 rounded">
                        <div><strong>API URL:</strong> {process.env.NEXT_PUBLIC_API_URL || "Not set"}</div>
                        <div><strong>WebSocket URL:</strong> {process.env.NEXT_PUBLIC_API_URL 
                            ? process.env.NEXT_PUBLIC_API_URL.replace('http', 'ws').replace('https', 'wss') + '/ws'
                            : 'ws://localhost:8080/ws'
                        }</div>
                    </div>

                    {/* Test Buttons */}
                    <div className="space-y-2">
                        <Button 
                            onClick={testAllEndpoints}
                            className="w-full"
                            size="sm"
                        >
                            Test All Endpoints
                        </Button>
                        
                        <div className="grid grid-cols-1 gap-2">
                            <Button 
                                onClick={() => testEndpoint("Unread Count", "/notification/realtime/count")}
                                variant="outline"
                                size="sm"
                                disabled={isLoading["Unread Count"]}
                            >
                                {isLoading["Unread Count"] ? "Testing..." : "Test Unread Count"}
                            </Button>
                            
                            <Button 
                                onClick={() => testEndpoint("Recent Notifications", "/notification/realtime/recent")}
                                variant="outline"
                                size="sm"
                                disabled={isLoading["Recent Notifications"]}
                            >
                                {isLoading["Recent Notifications"] ? "Testing..." : "Test Recent Notifications"}
                            </Button>
                            
                            <Button 
                                onClick={() => testEndpoint("Mark All Read", "/notification", "PATCH", { markAllAsRead: true })}
                                variant="outline"
                                size="sm"
                                disabled={isLoading["Mark All Read"]}
                            >
                                {isLoading["Mark All Read"] ? "Testing..." : "Test Mark All Read"}
                            </Button>
                            
                            <Button 
                                onClick={() => testEndpoint("Mark Individual Read", "/notification/1", "PATCH", { isRead: true })}
                                variant="outline"
                                size="sm"
                                disabled={isLoading["Mark Individual Read"]}
                            >
                                {isLoading["Mark Individual Read"] ? "Testing..." : "Test Mark Individual Read"}
                            </Button>
                        </div>
                    </div>

                    {/* Results */}
                    <div className="space-y-2">
                        <h4 className="text-sm font-medium">Results:</h4>
                        {Object.entries(results).map(([name, result]) => (
                            <div key={name} className="text-xs p-2 rounded border">
                                <div className="flex items-center justify-between mb-1">
                                    <span className="font-medium">{name}</span>
                                    <span className={`px-2 py-1 rounded text-xs ${
                                        result.success 
                                            ? "bg-green-100 text-green-800" 
                                            : "bg-red-100 text-red-800"
                                    }`}>
                                        {result.success ? "Success" : "Failed"}
                                    </span>
                                </div>
                                <div className="text-grey-600 mb-1">
                                    {result.timestamp}
                                </div>
                                {result.success ? (
                                    <pre className="text-xs bg-grey-50 p-1 rounded overflow-x-auto">
                                        {JSON.stringify(result.data, null, 2)}
                                    </pre>
                                ) : (
                                    <div className="text-red-600">
                                        {result.error}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
} 