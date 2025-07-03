"use client";
import { useEffect, useCallback } from "react";
import { useSession } from "next-auth/react";
import { subscribeNotification } from "@/action/notification/notification-action";
import { getDeviceId } from "@/utils/get-device-id";

interface OneSignalUserManagerProps {
    appId: string;
    userRole?: "ADMIN" | "MUSEUM_OWNER" | "VISITOR";
}

export function OneSignalUserManager({ appId, userRole }: OneSignalUserManagerProps) {
    const { data: session, status } = useSession();

    // Get current user ID from session
    const getCurrentUserId = useCallback(() => {
        if (!session?.user) return null;
        // Try different possible user ID locations based on your auth structure
        const possibleIds = [
            session.user.id,
            session.user.payload?.user?.appUserRegister?.userId,
            session.user.payload?.user?.visitorId,
            session.user.payload?.user?.museumId,
        ];
        console.log("[OneSignalUserManager] Possible userIds:", possibleIds);
        const userId = possibleIds.find(id => typeof id === "string" && id);
        console.log("[OneSignalUserManager] Selected userId:", userId);
        return userId;
    }, [session]);

    // Handle user login - set external user ID and subscribe
    const handleUserLogin = useCallback(async (userId: string) => {
        try {
            console.log("🔔 OneSignal: User logged in, setting external user ID:", userId);
            
            // Set external user ID in OneSignal
            await window.OneSignal.setExternalUserId(userId);
            
            // Get the OneSignal device ID
            const deviceId = await window.OneSignal.getUserId();
            const browserDeviceId = await getDeviceId();
            
            if (deviceId && browserDeviceId) {
                console.log("🔔 OneSignal: Device ID:", deviceId, "Browser Device ID:", browserDeviceId);
                
                // Subscribe to notifications with external user ID and deviceId
                const result = await subscribeNotification({
                    subscriptionCode: deviceId,
                    externalUserId: userId,
                    userRole: userRole || "VISITOR",
                    deviceId: browserDeviceId,
                });
                
                if (result?.success) {
                    console.log("🔔 OneSignal: Successfully subscribed user to notifications");
                } else {
                    console.error("🔔 OneSignal: Failed to subscribe user:", result);
                }
            }
        } catch (error) {
            console.error("🔔 OneSignal: Error handling user login:", error);
        }
    }, [userRole]);

    // Check if OneSignal is initialized and ready
    const isOneSignalReady = useCallback(() => {
        return window.OneSignal && window.OneSignal.initialized;
    }, []);

    // Initialize OneSignal if not already done
    const initializeOneSignal = useCallback(async () => {
        if (isOneSignalReady()) {
            console.log("🔔 OneSignal: Already initialized");
            return;
        }

        try {
            console.log("🔔 OneSignal: Initializing...");
            await window.OneSignal.init({
                appId: appId,
                allowLocalhostAsSecureOrigin: true,
                autoRegister: false,
                notifyButton: { enable: false },
                welcomeNotification: { disable: true },
            });
            console.log("🔔 OneSignal: Initialized successfully");
        } catch (error) {
            console.error("🔔 OneSignal: Initialization failed:", error);
        }
    }, [appId, isOneSignalReady]);

    // Main effect to handle user authentication state changes
    useEffect(() => {
        const handleAuthStateChange = async () => {
            if (!isOneSignalReady()) {
                await initializeOneSignal();
            }

            if (status === "authenticated" && session?.user) {
                const userId = getCurrentUserId();
                if (userId) {
                    await handleUserLogin(userId);
                }
            } else if (status === "unauthenticated") {
                // For logout, we need to handle this differently since session is already cleared
                // We'll rely on the logout event in auth.ts or manual logout handling
                console.log("🔔 OneSignal: User unauthenticated");
            }
        };

        handleAuthStateChange();
    }, [status, session, getCurrentUserId, handleUserLogin, isOneSignalReady, initializeOneSignal]);

    // Listen for OneSignal subscription changes
    useEffect(() => {
        if (!isOneSignalReady()) return;

        const handleSubscriptionChange = (event: unknown) => {
            console.log("🔔 OneSignal: Subscription changed:", event);
            
            // If user is authenticated and subscription is enabled, ensure external user ID is set
            if (status === "authenticated" && session?.user && isOptedInEvent(event) && event.current.optedIn) {
                const userId = getCurrentUserId();
                if (userId) {
                    window.OneSignal.setExternalUserId(userId).catch(console.error);
                }
            }
        };

        // Listen for subscription changes
        window.OneSignal.on('subscriptionChange', handleSubscriptionChange);

        return () => {
            window.OneSignal.off('subscriptionChange', handleSubscriptionChange);
        };
    }, [status, session, getCurrentUserId, isOneSignalReady]);

    // Add a type guard for event to check if it has a 'current' property with 'optedIn'
    function isOptedInEvent(event: unknown): event is { current: { optedIn: boolean } } {
        if (
            typeof event === 'object' &&
            event !== null &&
            'current' in event
        ) {
            const current = (event as { current?: unknown }).current;
            return (
                typeof current === 'object' &&
                current !== null &&
                'optedIn' in current
            );
        }
        return false;
    }

    // This component doesn't render anything visible
    return null;
} 