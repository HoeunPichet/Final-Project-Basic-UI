"use client";
import { subscribeNotification } from "@/action/notification/notification-action";
import React, { useEffect, useState, useCallback } from "react";
import { useSession } from "next-auth/react";
import { getDeviceId } from "@/utils/get-device-id";
import { waitForOneSignal } from "@/utils/waitForOneSignal";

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
            return;
        }

        // If currently initializing, wait for the existing promise
        if (this.initializing && this.initPromise) {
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
        // Check if OneSignal script is loading
        const scriptElement = document.querySelector(
            'script[src*="OneSignalSDK.js"]'
        );
        if (!scriptElement) {
            throw new Error(
                "OneSignal script not found in DOM. Please check if the script tag is properly included."
            );
        }

        // Wait for OneSignal to be available with a reasonable timeout
        let attempts = 0;
        const maxAttempts = 20; // Increased attempts
        const waitTime = 250; // Reduced wait time between attempts

        while (!window.OneSignal && attempts < maxAttempts) {
            await new Promise((resolve) => setTimeout(resolve, waitTime));
            attempts++;
        }

        if (!window.OneSignal) {
            throw new Error(
                `OneSignal SDK not loaded after ${
                    maxAttempts * waitTime
                }ms. Please check if the script is loading properly.`
            );
        }

        // Check if OneSignal is already initialized by testing multiple methods
        let isAlreadyInitialized = false;

        try {
            // Try multiple methods to check if OneSignal is responsive
            const checks = [
                window.OneSignal.isPushNotificationsEnabled(),
                window.OneSignal.getUserId().catch(() => null), // This might fail if not subscribed, but shouldn't throw if initialized
                window.OneSignal.getNotificationPermission().catch(() => null),
            ];

            const timeoutPromise = new Promise<boolean>((_, reject) =>
                setTimeout(() => reject(new Error("Test timeout")), 3000)
            );

            // Wait for at least one check to succeed
            await Promise.race([Promise.any(checks), timeoutPromise]);

            isAlreadyInitialized = true;
        } catch (testErr) {
            console.log(testErr);
            isAlreadyInitialized = false;
        }

        // Only initialize if not already done
        if (!isAlreadyInitialized) {
            try {
                const initPromise = window.OneSignal.init({
                    appId: appId,
                    allowLocalhostAsSecureOrigin: true,
                    autoRegister: false,
                    notifyButton: { enable: false },
                    welcomeNotification: { disable: true },
                });

                const timeoutPromise = new Promise<void>((_, reject) =>
                    setTimeout(
                        () => reject(new Error("Initialization timeout")),
                        10000
                    )
                );

                await Promise.race([initPromise, timeoutPromise]);

                // Wait a bit for initialization to complete
                await new Promise<void>((resolve) => setTimeout(resolve, 1000));
            } catch (initError) {
                // Check if the error is about multiple initializations
                const errorMessage =
                    initError instanceof Error ? initError.message : "";
                if (
                    errorMessage.includes("can only be initialized once") ||
                    errorMessage.includes("already initialized") ||
                    errorMessage.includes("Extra initializations are ignored")
                ) {
                    return;
                }

                throw new Error(
                    `OneSignal initialization failed: ${errorMessage}`
                );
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
    const { data: session } = useSession();

    // Save to backend function with external user ID
    const saveToBackend = useCallback(
        async (deviceId: string): Promise<void> => {
            try {
                const currentUserId =
                    session?.user?.id ||
                    session?.user?.payload?.user?.appUserRegister?.userId ||
                    session?.user?.payload?.user?.visitorId ||
                    session?.user?.payload?.user?.museumId;
                const browserDeviceId = await getDeviceId();

                const result = await subscribeNotification({
                    subscriptionCode: deviceId,
                    externalUserId: currentUserId || "",
                    userRole: userRole || "VISITOR",
                    deviceId: browserDeviceId,
                });
                console.log("🔔 result", result);
            } catch (err) {
                console.log(
                    "🔔 Continuing without backend save - OneSignal subscription still active",
                    err
                );

                if (process.env.NODE_ENV === "development") {
                    console.log(
                        "🔔 Development Note: Backend server may not be running. OneSignal will still work for push notifications."
                    );
                }
            }
        },
        [session, userRole]
    );

    // Request notification permission function
    const requestNotificationPermission =
        useCallback(async (): Promise<void> => {
            setStatus("requesting");

            try {
                await waitForOneSignal();
                // Always check the current browser permission
                if (Notification.permission === "denied") {
                    setStatus("error");
                    return;
                }

                if (Notification.permission === "default") {
                    const browserPermission =
                        await Notification.requestPermission();

                    if (browserPermission !== "granted") {
                        setStatus("error");
                        return;
                    }
                }

                // At this point, permission is granted
                // Register with OneSignal
                await window.OneSignal.registerForPushNotifications();

                // Wait and verify subscription with multiple checks
                let isEnabled = false;
                let attempts = 0;
                const maxAttempts = 5;

                while (!isEnabled && attempts < maxAttempts) {
                    attempts++;
                    const waitTime = attempts * 1000;

                    await new Promise<void>((resolve) =>
                        setTimeout(resolve, waitTime)
                    );

                    isEnabled =
                        await window.OneSignal.isPushNotificationsEnabled();
                    if (isEnabled) break;
                }

                if (isEnabled) {
                    const deviceId = await window.OneSignal.getUserId();

                    if (!deviceId) {
                        setStatus("error");
                        return;
                    }

                    // Save to backend
                    await saveToBackend(deviceId);
                    onSubscriptionSaved?.(deviceId);
                } else {
                    setStatus("error");
                }
            } catch (err) {
                setStatus("error");
                console.log(err);
            }
        }, [saveToBackend, onSubscriptionSaved]);

    // Manual trigger function for testing
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const handleManualTrigger = useCallback(async (): Promise<void> => {
        setStatus("requesting");

        try {
            // Reset OneSignal state first
            if (window.OneSignal) {
                try {
                    await window.OneSignal.setSubscription(false);
                } catch (resetErr) {
                    console.log(resetErr);
                }
            }

            // Force request permission
            await requestNotificationPermission();
        } catch (err) {
            setStatus("error");
            console.log(err);
        }
    }, [requestNotificationPermission]);

    // Initialize OneSignal and request permission
    useEffect(() => {
        const initializeAndRequest = async () => {
            // Check if user role is allowed
            if (userRole && !showForRoles.includes(userRole)) {
                setStatus("hidden");
                return;
            }

            try {
                // Wait for OneSignal SDK to be loaded
                await waitForOneSignal();

                // Use the global OneSignal manager with timeout
                const manager = OneSignalManager.getInstance();

                // Add a timeout for the entire initialization process
                const initTimeout = setTimeout(() => {
                    setStatus("error");
                }, 15000); // 15 second timeout

                try {
                    await manager.initialize(appId);
                    clearTimeout(initTimeout);
                } catch (initError) {
                    clearTimeout(initTimeout);
                    throw initError;
                }

                // Always request permission, even if previously subscribed
                // This ensures the notification prompt shows every time after login

                // Request permission if not subscribed
                setTimeout(() => {
                    requestNotificationPermission().catch((err) => {
                        console.log(err);
                        setStatus("error");
                    });
                }, autoRequestDelay);
            } catch (err) {
                const errorMessage =
                    err instanceof Error
                        ? err.message
                        : "Unknown initialization error";
                console.log(errorMessage);
                setStatus("error");
            }
        };

        initializeAndRequest().catch((err) => {
            console.log(err);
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
};

export default DirectNotificationPermission;
