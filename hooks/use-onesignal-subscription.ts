import { useState, useEffect, useCallback } from "react";
import { useSession } from "next-auth/react";
import { subscribeNotification, unsubscribeNotification } from "@/action/notification/notification-action";
import { getDeviceId } from "@/utils/get-device-id";

interface UseOneSignalSubscriptionProps {
    appId: string;
    userRole?: "ADMIN" | "MUSEUM_OWNER" | "VISITOR";
    autoSubscribe?: boolean;
}

interface OneSignalSubscriptionState {
    isInitialized: boolean;
    isSubscribed: boolean;
    deviceId: string | null;
    externalUserId: string | null;
    error: string | null;
    isLoading: boolean;
}

export function useOneSignalSubscription({
    appId,
    userRole = "VISITOR",
    autoSubscribe = true,
}: UseOneSignalSubscriptionProps) {
    const { data: session, status } = useSession();
    const [state, setState] = useState<OneSignalSubscriptionState>({
        isInitialized: false,
        isSubscribed: false,
        deviceId: null,
        externalUserId: null,
        error: null,
        isLoading: false,
    });

    // Get current user ID from session
    const getCurrentUserId = useCallback(() => {
        if (!session?.user) return null;
        
        const userId = 
            session.user.id || 
            session.user.payload?.user?.appUserRegister?.userId ||
            session.user.payload?.user?.visitorId ||
            session.user.payload?.user?.museumId;
            
        return userId;
    }, [session]);

    // Initialize OneSignal
    const initializeOneSignal = useCallback(async () => {
        if (state.isInitialized) return;

        try {
            setState(prev => ({ ...prev, isLoading: true, error: null }));

            // Check if OneSignal is already initialized
            if (window.OneSignal && window.OneSignal.initialized) {
                setState(prev => ({ ...prev, isInitialized: true, isLoading: false }));
                return;
            }

            // Initialize OneSignal
            await window.OneSignal.init({
                appId: appId,
                allowLocalhostAsSecureOrigin: true,
                autoRegister: false,
                notifyButton: { enable: false },
                welcomeNotification: { disable: true },
            });

            setState(prev => ({ ...prev, isInitialized: true, isLoading: false }));
        } catch (error) {
            console.error("🔔 OneSignal initialization failed:", error);
            setState(prev => ({ 
                ...prev, 
                error: `Initialization failed: ${error instanceof Error ? error.message : 'Unknown error'}`, 
                isLoading: false 
            }));
        }
    }, [appId, state.isInitialized]);

    // Subscribe to notifications
    const subscribe = useCallback(async () => {
        if (!state.isInitialized) {
            await initializeOneSignal();
        }

        try {
            setState(prev => ({ ...prev, isLoading: true, error: null }));

            // Request browser permission
            const permission = await Notification.requestPermission();
            if (permission !== "granted") {
                throw new Error("Notification permission denied");
            }

            // Register with OneSignal
            await window.OneSignal.registerForPushNotifications();

            // Wait for subscription to be enabled
            let attempts = 0;
            const maxAttempts = 10;
            let isEnabled = false;

            while (!isEnabled && attempts < maxAttempts) {
                attempts++;
                await new Promise(resolve => setTimeout(resolve, 1000));
                isEnabled = await window.OneSignal.isPushNotificationsEnabled();
            }

            if (!isEnabled) {
                throw new Error("Failed to enable push notifications");
            }

            // Get device ID
            const deviceId = await window.OneSignal.getUserId();
            const browserDeviceId = await getDeviceId();
            if (!deviceId || !browserDeviceId) {
                throw new Error("No device ID received");
            }

            // Set external user ID if user is authenticated
            const currentUserId = getCurrentUserId();
            if (currentUserId) {
                await window.OneSignal.setExternalUserId(currentUserId);
            }

            // Save to backend
            const result = await subscribeNotification({
                subscriptionCode: deviceId,
                externalUserId: currentUserId || "",
                userRole: userRole,
                deviceId: browserDeviceId,
            });

            if (!result?.success) {
                console.warn("🔔 Backend subscription failed, but OneSignal subscription is active");
            }

            setState(prev => ({
                ...prev,
                isSubscribed: true,
                deviceId,
                externalUserId: currentUserId,
                isLoading: false,
            }));

        } catch (error) {
            console.error("🔔 Subscription failed:", error);
            setState(prev => ({
                ...prev,
                error: `Subscription failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
                isLoading: false,
            }));
        }
    }, [state.isInitialized, initializeOneSignal, getCurrentUserId, userRole]);

    // Unsubscribe from notifications
    const unsubscribe = useCallback(async () => {
        try {
            setState(prev => ({ ...prev, isLoading: true, error: null }));

            const browserDeviceId = await getDeviceId();
            if (browserDeviceId) {
                // Unsubscribe from backend
                await unsubscribeNotification({
                    deviceId: browserDeviceId,
                });
            }

            // Remove external user ID
            await window.OneSignal.removeExternalUserId();

            setState(prev => ({
                ...prev,
                isSubscribed: false,
                deviceId: null,
                externalUserId: null,
                isLoading: false,
            }));

        } catch (error) {
            console.error("🔔 Unsubscription failed:", error);
            setState(prev => ({
                ...prev,
                error: `Unsubscription failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
                isLoading: false,
            }));
        }
    }, []);

    // Handle user authentication changes
    useEffect(() => {
        const handleAuthChange = async () => {
            if (!state.isInitialized) {
                await initializeOneSignal();
            }

            if (status === "authenticated" && session?.user) {
                const currentUserId = getCurrentUserId();
                
                if (currentUserId && state.isSubscribed) {
                    // Update external user ID for existing subscription
                    try {
                        await window.OneSignal.setExternalUserId(currentUserId);
                        setState(prev => ({ ...prev, externalUserId: currentUserId }));
                    } catch (error) {
                        console.error("🔔 Failed to update external user ID:", error);
                    }
                } else if (currentUserId && autoSubscribe && !state.isSubscribed) {
                    // Auto-subscribe if enabled
                    await subscribe();
                }
            } else if (status === "unauthenticated") {
                // Handle logout
                if (state.isSubscribed) {
                    await unsubscribe();
                }
            }
        };

        handleAuthChange();
    }, [status, session, state.isInitialized, state.isSubscribed, getCurrentUserId, autoSubscribe, subscribe, unsubscribe, initializeOneSignal]);

    // Check subscription status on mount
    useEffect(() => {
        const checkSubscriptionStatus = async () => {
            if (!state.isInitialized) return;

            try {
                const isEnabled = await window.OneSignal.isPushNotificationsEnabled();
                const deviceId = await window.OneSignal.getUserId();
                const externalUserId = await window.OneSignal.getExternalUserId();

                setState(prev => ({
                    ...prev,
                    isSubscribed: isEnabled,
                    deviceId: deviceId || null,
                    externalUserId: externalUserId || null,
                }));
            } catch (error) {
                console.error("🔔 Failed to check subscription status:", error);
            }
        };

        if (state.isInitialized) {
            checkSubscriptionStatus();
        }
    }, [state.isInitialized]);

    return {
        ...state,
        subscribe,
        unsubscribe,
        initialize: initializeOneSignal,
    };
} 