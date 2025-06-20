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

// Global flag to prevent multiple initializations
let oneSignalGloballyInitialized = false;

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

                // Check if OneSignal is loaded
                if (!window.OneSignal) {
                    setError("OneSignal not loaded");
                    setStatus("error");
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
                    // Check if OneSignal is already initialized
                    let isAlreadyInitialized = oneSignalGloballyInitialized;

                    if (!isAlreadyInitialized) {
                        try {
                            // Test if OneSignal is responsive (already initialized)
                            const timeoutPromise = new Promise<boolean>(
                                (_, reject) =>
                                    setTimeout(
                                        () =>
                                            reject(
                                                new Error("OneSignal check timeout")
                                            ),
                                        2000
                                    )
                            );

                            await Promise.race([
                                window.OneSignal.isPushNotificationsEnabled(),
                                timeoutPromise,
                            ]);
                            isAlreadyInitialized = true;
                            oneSignalGloballyInitialized = true;
                            console.log(
                                "🔔 OneSignal already initialized and responsive"
                            );
                        } catch (err) {
                            console.log(
                                "🔔 OneSignal not initialized yet:",
                                (err as Error).message
                            );
                        }
                    }

                    // Only initialize if not already done
                    if (!isAlreadyInitialized && !oneSignalGloballyInitialized) {
                        console.log(
                            "🔔 Initializing OneSignal for the first time..."
                        );

                        try {
                            await window.OneSignal.init({
                                appId: appId,
                                allowLocalhostAsSecureOrigin: true,
                                autoRegister: false,
                                notifyButton: { enable: false },
                                welcomeNotification: { disable: true },
                            });

                            // Mark as globally initialized
                            oneSignalGloballyInitialized = true;
                            console.log("🔔 OneSignal initialized successfully");

                            // Wait a bit for initialization to complete
                            await new Promise<void>((resolve) =>
                                setTimeout(resolve, 1000)
                            );
                        } catch (initError) {
                            console.error(
                                "🔔 OneSignal initialization failed:",
                                initError
                            );
                            // If init fails, still mark as attempted to prevent retry
                            oneSignalGloballyInitialized = true;
                            throw initError;
                        }
                    } else {
                        console.log(
                            "🔔 Skipping initialization - already done globally"
                        );
                    }

                    // Check if already subscribed
                    let isAlreadySubscribed = false;
                    try {
                        const timeoutPromise = new Promise<boolean>((_, reject) =>
                            setTimeout(
                                () =>
                                    reject(new Error("Subscription check timeout")),
                                3000
                            )
                        );

                        isAlreadySubscribed = await Promise.race([
                            window.OneSignal.isPushNotificationsEnabled(),
                            timeoutPromise,
                        ]);
                        console.log("🔔 Already subscribed:", isAlreadySubscribed);
                    } catch (err) {
                        console.log(
                            "🔔 Subscription check failed, proceeding with request:",
                            (err as Error).message
                        );
                        isAlreadySubscribed = false;
                    }

                    if (isAlreadySubscribed) {
                        try {
                            const existingId = await window.OneSignal.getUserId();
                            if (existingId) {
                                setPlayerId(existingId);
                                setStatus("success");
                                console.log(
                                    "🔔 Already subscribed with ID:",
                                    existingId
                                );
                                return;
                            }
                        } catch (err) {
                            console.log("🔔 Could not get existing user ID:", err);
                        }
                    }

                    // Request permission if not subscribed
                    console.log("🔔 Not subscribed, requesting permission...");
                    console.log(
                        `🔔 Waiting ${autoRequestDelay}ms before requesting permission...`
                    );
                    setTimeout(() => {
                        requestNotificationPermission().catch((err) => {
                            console.error(
                                "🔔 Auto permission request failed:",
                                err
                            );
                        });
                    }, autoRequestDelay);
                } catch (err) {
                    console.error("🔔 Initialization failed:", err);
                    setError("Failed to initialize: " + (err as Error).message);
                    setStatus("error");
                }
            };

            initializeAndRequest().catch((err) => {
                console.error("🔔 Initialize and request failed:", err);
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

        // Small status indicator (optional - you can remove this to show nothing)
        return (
            <div className="fixed bottom-4 right-4 z-50">
                {status === "initializing" && (
                    <div className="bg-blue-100 border border-blue-300 text-blue-800 px-3 py-2 rounded-lg text-sm">
                        🔔 Initializing notifications...
                    </div>
                )}

                {status === "requesting" && (
                    <div className="bg-yellow-100 border border-yellow-300 text-yellow-800 px-3 py-2 rounded-lg text-sm">
                        🔔 Requesting permission...
                    </div>
                )}
            </div>
        );
    };

export default DirectNotificationPermission;
