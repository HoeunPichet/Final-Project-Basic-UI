"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { apiRequestClient } from "@/utils/api-client"; // Adjust path as needed
import { getDeviceId } from "@/utils/get-device-id";
import { ApiResponse } from "@/types/response";

interface OneSignalLogoutHandlerProps {
    onLogout?: () => void;
}

type SessionProps = {
    user: {
        payload: {
            token: string;
        };
    };
};

export function OneSignalLogoutHandler({ onLogout }: OneSignalLogoutHandlerProps) {
    const { data: session, status } = useSession();
    const [capturedToken, setCapturedToken] = useState<string | null>(null);

    // Capture the token while user is still authenticated
    useEffect(() => {
        if (status === "authenticated" && session) {
            const sessionData = session as SessionProps;
            const token = sessionData?.user?.payload?.token;
            if (token && !capturedToken) {
                setCapturedToken(token);
                console.log("🔔 OneSignal: Token captured for potential logout");
            }
        }
    }, [status, session, capturedToken]);

    // Handle logout when status becomes unauthenticated
    useEffect(() => {
        if (status === "unauthenticated") {
            const handleLogout = async () => {
                try {
                    console.log("🔔 OneSignal: Handling logout...");
                    const browserDeviceId = await getDeviceId();
                    
                    if (browserDeviceId) {
                        try {
                            // Use the client API function with captured token
                            const result = await apiRequestClient<ApiResponse<null>>(
                                `/notification/unsubscribe-device`,
                                capturedToken || undefined, // Use captured token or undefined
                                {
                                    method: "POST",
                                    body: {
                                        deviceId: browserDeviceId,
                                    },
                                }
                            );
                            
                            if (result?.success) {
                                console.log("🔔 OneSignal: Successfully unsubscribed user from notifications");
                            } else {
                                console.warn("🔔 OneSignal: Failed to unsubscribe user:", result);
                            }
                        } catch (error) {
                            console.error("🔔 OneSignal: Error unsubscribing from notifications:", error);
                            // Don't throw - continue with OneSignal cleanup
                        }
                    }
                    
                    // Remove external user ID from OneSignal
                    if (window.OneSignal) {
                        await window.OneSignal.removeExternalUserId();
                        console.log("🔔 OneSignal: Removed external user ID");
                    }
                    
                    // Clear the captured token
                    setCapturedToken(null);
                    
                    // Call the optional onLogout callback
                    onLogout?.();
                } catch (error) {
                    console.error("🔔 OneSignal: Error during logout handling:", error);
                }
            };
            
            // Small delay to ensure OneSignal is ready
            const timeoutId = setTimeout(handleLogout, 100);
            return () => clearTimeout(timeoutId);
        }
    }, [status, capturedToken, onLogout]);

    // This component doesn't render anything visible
    return null;
}