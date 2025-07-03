"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import DirectNotificationPermission from "./direct-notification-permission-props";

interface GlobalNotificationPermissionProps {
    appId: string;
    showForRoles?: Array<"ADMIN" | "MUSEUM_OWNER" | "VISITOR">;
    autoRequestDelay?: number;
}

const GlobalNotificationPermission: React.FC<GlobalNotificationPermissionProps> = ({
    appId,
    showForRoles = ["ADMIN", "MUSEUM_OWNER", "VISITOR"],
    autoRequestDelay = 2000,
}) => {
    const [showComponent, setShowComponent] = useState(false);
    const { data: session, status } = useSession();

    useEffect(() => {
        const checkUserAndShow = () => {
            if (status === "loading") return;
            
            if (status === "authenticated" && session?.user) {
                try {
                    // Extract role from session data (client-side)
                    const userRole = 
                        session.user.appUserRegister?.role ||
                        session.user.payload?.user?.appUserRegister?.role ||
                        session.user.payload?.user?.role ||
                        null;

                    // Map backend role to component role
                    let mappedRole: "ADMIN" | "MUSEUM_OWNER" | "VISITOR" | undefined;
                    if (userRole === "ROLE_ADMIN") mappedRole = "ADMIN";
                    else if (userRole === "ROLE_MUSEUM_OWNER") mappedRole = "MUSEUM_OWNER";
                    else if (userRole === "ROLE_VISITOR") mappedRole = "VISITOR";

                    // Check if role is allowed
                    if (mappedRole && showForRoles.includes(mappedRole)) {
                        setShowComponent(true);
                    } else {
                        setShowComponent(false);
                    }
                } catch (error) {
                    console.error("Error getting user role:", error);
                    setShowComponent(false);
                }
            } else {
                setShowComponent(false);
            }
        };

        checkUserAndShow();
    }, [session, status, showForRoles]);

    // Don't render if not authenticated or role not allowed
    if (!showComponent) {
        return null;
    }

    // Extract role from session data
    const userRole = 
        session?.user?.appUserRegister?.role ||
        session?.user?.payload?.user?.appUserRegister?.role ||
        session?.user?.payload?.user?.role ||
        null;

    // Map backend role to component role
    let mappedRole: "ADMIN" | "MUSEUM_OWNER" | "VISITOR" | undefined;
    if (userRole === "ROLE_ADMIN") mappedRole = "ADMIN";
    else if (userRole === "ROLE_MUSEUM_OWNER") mappedRole = "MUSEUM_OWNER";
    else if (userRole === "ROLE_VISITOR") mappedRole = "VISITOR";

    return (
        <DirectNotificationPermission
            appId={appId}
            userRole={mappedRole}
            showForRoles={showForRoles}
            autoRequestDelay={autoRequestDelay}
        />
    );
};

export default GlobalNotificationPermission; 