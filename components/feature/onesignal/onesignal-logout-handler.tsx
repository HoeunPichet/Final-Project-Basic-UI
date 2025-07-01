"use client";
import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { unsubscribeNotification } from "@/action/notification/notification-action";
import { getDeviceId } from "@/utils/get-device-id";

interface OneSignalLogoutHandlerProps {
    onLogout?: () => void;
}

export function OneSignalLogoutHandler({
    onLogout,
}: OneSignalLogoutHandlerProps) {
    const { status } = useSession();

    // Listen for session changes to detect logout
    useEffect(() => {
        if (status === "unauthenticated") {
            // Define handleLogout inside useEffect to avoid dependency warning
            const handleLogout = async () => {
                try {
                    console.log("🔔 OneSignal: Handling logout...");
                    // Get current external user ID before removing it
                    const browserDeviceId = await getDeviceId();
                    if (browserDeviceId) {
                        // Unsubscribe from notifications
                        try {
                            const result = await unsubscribeNotification({
                                deviceId: browserDeviceId,
                            });
                            if (result?.success) {
                                console.log(
                                    "🔔 OneSignal: Successfully unsubscribed user from notifications"
                                );
                            } else {
                                console.error(
                                    "🔔 OneSignal: Failed to unsubscribe user:",
                                    result
                                );
                            }
                        } catch (error) {
                            console.error(
                                "🔔 OneSignal: Error unsubscribing from notifications:",
                                error
                            );
                        }
                    }
                    // Remove external user ID from OneSignal
                    await window.OneSignal.removeExternalUserId();
                    console.log("🔔 OneSignal: Removed external user ID");
                    // Call the optional onLogout callback
                    onLogout?.();
                } catch (error) {
                    console.error(
                        "🔔 OneSignal: Error during logout handling:",
                        error
                    );
                }
            };
            // Small delay to ensure OneSignal is ready
            const timeoutId = setTimeout(() => {
                handleLogout();
            }, 100);
            return () => clearTimeout(timeoutId);
        }
    }, [status, onLogout]);

    // This component doesn't render anything visible
    return null;
}
