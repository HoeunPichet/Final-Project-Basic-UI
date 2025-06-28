"use client";
import { subscribeNotification } from "@/action/notification/notification-action";
import React, { useEffect, useState, useCallback } from "react";

interface DirectNotificationPermissionProps {
    appId: string;
    userRole?: "ADMIN" | "MUSEUM_OWNER" | "VISITOR";
    showForRoles?: Array<"ADMIN" | "MUSEUM_OWNER" | "VISITOR">;
    onSubscriptionSaved?: (playerId: string) => void;
    autoRequestDelay?: number; // Delay before auto-requesting permission (in ms)
}

// Global OneSignal manager to prevent multiple initializations
class OneSignalManager {
    private static instance: OneSignalManager;
    private initialized = false;
    private initializing = false;
    private initPromise: Promise<void> | null = null;

    private constructor() {}

    static getInstance(): OneSignalManager {
        if (!OneSignalManager.instance) {
            OneSignalManager.instance = new OneSignalManager();
        }
        return OneSignalManager.instance;
    }

    async initialize(appId: string): Promise<void> {
        // If already initialized, return immediately
        if (this.initialized) {
            console.log("🔔 OneSignal already initialized, skipping...");
            return;
        }

        // If currently initializing, wait for the existing promise
        if (this.initializing && this.initPromise) {
            console.log("🔔 OneSignal initialization in progress, waiting...");
            return this.initPromise;
        }

        // Start initialization
        this.initializing = true;
        this.initPromise = this.performInitialization(appId);
        
        try {
            await this.initPromise;
            this.initialized = true;
        } finally {
            this.initializing = false;
        }
    }

    private async performInitialization(appId: string): Promise<void> {
        console.log("🔔 Starting OneSignal initialization...");

        // Check if OneSignal script is loading
        const scriptElement = document.querySelector('script[src*="OneSignalSDK.js"]');
        if (!scriptElement) {
            throw new Error("OneSignal script not found in DOM. Please check if the script tag is properly included.");
        }

        console.log("🔔 OneSignal script found in DOM");

        // Wait for OneSignal to be available with a reasonable timeout
        let attempts = 0;
        const maxAttempts = 20; // Increased attempts
        const waitTime = 250; // Reduced wait time between attempts
        
        while (!window.OneSignal && attempts < maxAttempts) {
            await new Promise(resolve => setTimeout(resolve, waitTime));
            attempts++;
            console.log(`🔔 Waiting for OneSignal SDK... (${attempts}/${maxAttempts})`);
        }

        if (!window.OneSignal) {
            throw new Error(`OneSignal SDK not loaded after ${maxAttempts * waitTime}ms. Please check if the script is loading properly.`);
        }

        console.log("🔔 OneSignal SDK found, checking if already initialized...");

        // Check if OneSignal is already initialized by testing multiple methods
        let isAlreadyInitialized = false;
        
        try {
            // Try multiple methods to check if OneSignal is responsive
            const checks = [
                window.OneSignal.isPushNotificationsEnabled(),
                window.OneSignal.getUserId().catch(() => null), // This might fail if not subscribed, but shouldn't throw if initialized
                window.OneSignal.getNotificationPermission().catch(() => null)
            ];
            
            const timeoutPromise = new Promise<boolean>((_, reject) => 
                setTimeout(() => reject(new Error("Test timeout")), 3000)
            );
            
            // Wait for at least one check to succeed
            await Promise.race([
                Promise.any(checks),
                timeoutPromise
            ]);
            
            console.log("🔔 OneSignal already initialized and responsive");
            isAlreadyInitialized = true;
        } catch (testErr) {
            console.log("🔔 OneSignal not initialized yet, proceeding with init...", testErr);
            isAlreadyInitialized = false;
        }

        // Only initialize if not already done
        if (!isAlreadyInitialized) {
            try {
                console.log("🔔 Initializing OneSignal with config...");
                const initPromise = window.OneSignal.init({
                    appId: appId,
                    allowLocalhostAsSecureOrigin: true,
                    autoRegister: false,
                    notifyButton: { enable: false },
                    welcomeNotification: { disable: true },
                });
                
                const timeoutPromise = new Promise<void>((_, reject) => 
                    setTimeout(() => reject(new Error("Initialization timeout")), 10000)
                );
                
                await Promise.race([initPromise, timeoutPromise]);
                console.log("🔔 OneSignal initialized successfully");
                
                // Wait a bit for initialization to complete
                await new Promise<void>((resolve) => setTimeout(resolve, 1000));
            } catch (initError) {
                // Check if the error is about multiple initializations
                const errorMessage = initError instanceof Error ? initError.message : '';
                if (errorMessage.includes('can only be initialized once') || 
                    errorMessage.includes('already initialized') ||
                    errorMessage.includes('Extra initializations are ignored')) {
                    console.log("🔔 OneSignal was already initialized, continuing...");
                    return;
                }
                
                console.error("🔔 OneSignal initialization failed:", initError);
                throw new Error(`OneSignal initialization failed: ${errorMessage}`);
            }
        }
    }

    isInitialized(): boolean {
        return this.initialized;
    }
}

const DirectNotificationPermission: React.FC<
    DirectNotificationPermissionProps
> = ({
    appId,
    userRole,
    showForRoles = ["ADMIN", "MUSEUM_OWNER", "VISITOR"],
    onSubscriptionSaved,
    autoRequestDelay = 3000, // Default 3 seconds
}) => {
    const [status, setStatus] = useState<
        "initializing" | "requesting" | "success" | "error" | "hidden"
    >("initializing");
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [playerId, setPlayerId] = useState<string | null>(null);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [error, setError] = useState<string | null>(null);

    // Save to backend function
    const saveToBackend = useCallback(async (userId: string): Promise<void> => {
        try {
            console.log("🔔 Saving to backend...");

            // Check if backend is available by testing the API URL
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1';
            console.log("🔔 Backend URL:", apiUrl);

            const result = await subscribeNotification({
                subscriptionCode: userId,
            });

            if (result?.success || result) {
                console.log("🔔 Backend save successful:", result);
            } else {
                console.log("🔔 Backend save failed:", result);
            }
        } catch (err) {
            console.error("🔔 Backend save error:", err);
            // Don't throw error - OneSignal subscription can still work without backend
            console.log("🔔 Continuing without backend save - OneSignal subscription still active");
            
            // Show a user-friendly message in development
            if (process.env.NODE_ENV === 'development') {
                console.log("🔔 Development Note: Backend server may not be running. OneSignal will still work for push notifications.");
            }
        }
    }, []);

    // Request notification permission function
    const requestNotificationPermission =
        useCallback(async (): Promise<void> => {
            setStatus("requesting");
            console.log("🔔 Requesting notification permission directly...");

            try {
                // Request browser permission first
                const browserPermission =
                    await Notification.requestPermission();
                console.log("🔔 Browser permission result:", browserPermission);

                if (browserPermission !== "granted") {
                    setError("Permission denied");
                    setStatus("error");
                    return;
                }

                // Register with OneSignal
                console.log("🔔 Registering with OneSignal...");
                await window.OneSignal.registerForPushNotifications();

                // Wait and verify subscription with multiple checks
                let isEnabled = false;
                let attempts = 0;
                const maxAttempts = 5;

                while (!isEnabled && attempts < maxAttempts) {
                    attempts++;
                    const waitTime = attempts * 1000;

                    console.log(
                        `🔔 Checking subscription (attempt ${attempts}/${maxAttempts})...`
                    );
                    await new Promise<void>((resolve) =>
                        setTimeout(resolve, waitTime)
                    );

                    isEnabled =
                        await window.OneSignal.isPushNotificationsEnabled();
                    console.log(`🔔 Status after ${waitTime}ms:`, isEnabled);
                    if (isEnabled) break;
                }

                console.log("🔔 Final subscription status:", isEnabled);

                if (isEnabled) {
                    const userId = await window.OneSignal.getUserId();
                    console.log("🔔 Success! User ID:", userId);

                    if (!userId) {
                        setError(
                            "Subscription successful but no user ID received"
                        );
                        setStatus("error");
                        return;
                    }

                    setPlayerId(userId);
                    setStatus("success");

                    // Save to backend
                    await saveToBackend(userId);
                    onSubscriptionSaved?.(userId);
                } else {
                    setError("Subscription failed - please try again");
                    setStatus("error");
                }
            } catch (err) {
                console.error("🔔 Permission request failed:", err);
                setError(
                    "Failed to enable notifications: " + (err as Error).message
                );
                setStatus("error");
            }
        }, [saveToBackend, onSubscriptionSaved]);

    // Manual trigger function for testing
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const handleManualTrigger = useCallback(async (): Promise<void> => {
        console.log("🔧 Manual trigger clicked");
        setStatus("requesting");

        try {
            // Reset OneSignal state first
            if (window.OneSignal) {
                try {
                    await window.OneSignal.setSubscription(false);
                    console.log("🔧 OneSignal subscription reset");
                } catch (resetErr) {
                    console.log(
                        "🔧 Reset failed, continuing anyway:",
                        resetErr
                    );
                }
            }

            // Force request permission
            await requestNotificationPermission();
        } catch (err) {
            console.error("🔧 Manual trigger failed:", err);
            setError("Manual trigger failed: " + (err as Error).message);
            setStatus("error");
        }
    }, [requestNotificationPermission]);

    // Initialize OneSignal and request permission
    useEffect(() => {
        const initializeAndRequest = async (): Promise<void> => {
            console.log("🔔 Direct notification: Starting...");

            // Check if should show for this role
            if (userRole && !showForRoles.includes(userRole)) {
                setStatus("hidden");
                return;
            }

            // Check browser support
            if (!("Notification" in window)) {
                setError("Notifications not supported");
                setStatus("error");
                return;
            }

            // Check if permission already denied
            if (Notification.permission === "denied") {
                setError("Notifications blocked in browser");
                setStatus("error");
                return;
            }

            try {
                // Use the global OneSignal manager with timeout
                const manager = OneSignalManager.getInstance();
                
                // Add a timeout for the entire initialization process
                const initTimeout = setTimeout(() => {
                    console.error("🔔 OneSignal initialization timed out");
                    setError("OneSignal initialization timed out. Please refresh the page and try again.");
                    setStatus("error");
                }, 15000); // 15 second timeout

                try {
                    await manager.initialize(appId);
                    clearTimeout(initTimeout);
                } catch (initError) {
                    clearTimeout(initTimeout);
                    throw initError;
                }

                // Check if already subscribed
                let isAlreadySubscribed = false;
                try {
                    const subscriptionPromise = window.OneSignal.isPushNotificationsEnabled();
                    const subscriptionTimeout = new Promise<boolean>((_, reject) => 
                        setTimeout(() => reject(new Error("Subscription check timeout")), 5000)
                    );
                    
                    isAlreadySubscribed = await Promise.race([subscriptionPromise, subscriptionTimeout]);
                    console.log("🔔 Already subscribed:", isAlreadySubscribed);
                } catch (err) {
                    console.log("🔔 Subscription check failed, proceeding with request:", (err as Error).message);
                    isAlreadySubscribed = false;
                }

                if (isAlreadySubscribed) {
                    try {
                        const existingId = await window.OneSignal.getUserId();
                        if (existingId) {
                            setPlayerId(existingId);
                            setStatus("success");
                            console.log("🔔 Already subscribed with ID:", existingId);
                            return;
                        }
                    } catch (err) {
                        console.log("🔔 Could not get existing user ID:", err);
                    }
                }

                // Request permission if not subscribed
                console.log("🔔 Not subscribed, requesting permission...");
                console.log(`🔔 Waiting ${autoRequestDelay}ms before requesting permission...`);
                setTimeout(() => {
                    requestNotificationPermission().catch((err) => {
                        console.error("🔔 Auto permission request failed:", err);
                        setError("Failed to request notification permission: " + (err as Error).message);
                        setStatus("error");
                    });
                }, autoRequestDelay);
            } catch (err) {
                console.error("🔔 Initialization failed:", err);
                const errorMessage = err instanceof Error ? err.message : "Unknown initialization error";
                setError("Failed to initialize: " + errorMessage);
                setStatus("error");
            }
        };

        initializeAndRequest().catch((err) => {
            console.error("🔔 Initialize and request failed:", err);
            setError("Unexpected error: " + (err as Error).message);
            setStatus("error");
        });
    }, [
        appId,
        userRole,
        showForRoles,
        autoRequestDelay,
        requestNotificationPermission,
    ]);

    // Don't render anything if hidden
    if (status === "hidden") {
        return null;
    }

    // Debug mode - show more detailed status
    const isDebugMode = process.env.NODE_ENV === 'development';

    // Small status indicator (optional - you can remove this to show nothing)
    return (
        <div className="fixed bottom-4 right-4 z-50">
            {status === "initializing" && (
                <div className="bg-blue-100 border border-blue-300 text-blue-800 px-3 py-2 rounded-lg text-sm">
                    🔔 Initializing notifications...
                    {isDebugMode && (
                        <div className="text-xs mt-1">
                            OneSignal: {window.OneSignal ? 'Loaded' : 'Not loaded'}
                        </div>
                    )}
                </div>
            )}

            {status === "requesting" && (
                <div className="bg-yellow-100 border border-yellow-300 text-yellow-800 px-3 py-2 rounded-lg text-sm">
                    🔔 Requesting permission...
                </div>
            )}

            {status === "error" && (
                <div className="bg-red-100 border border-red-300 text-red-800 px-3 py-2 rounded-lg text-sm max-w-xs">
                    🔔 Error: {error}
                    {isDebugMode && (
                        <div className="text-xs mt-1">
                            OneSignal: {window.OneSignal ? 'Available' : 'Not available'}
                            <br />
                            Backend: {process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1'}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default DirectNotificationPermission;
