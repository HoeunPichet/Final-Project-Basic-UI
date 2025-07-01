import { fetchNotifications, fetchUnreadCount } from "@/action/notification/notification-action";
import NotificationProviderClient from "./notification-provider-client";
import { getSession } from "@/utils/session";

interface NotificationProviderProps {
    children: React.ReactNode;
    
}

export default async function NotificationProvider({ children }: NotificationProviderProps) {
    const session = await getSession();
    const token = session?.payload?.token ;
    let initialNotifications = [];
    let initialUnreadCount = 0;
    if (token) {
        try {
            initialNotifications = await fetchNotifications(token);
            initialUnreadCount = await fetchUnreadCount(token);
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (e) {
            // fallback to empty
        }
    }
    return (
        <NotificationProviderClient
            jwtToken={token || ""}
            initialNotifications={initialNotifications}
            initialUnreadCount={initialUnreadCount}
        >
            {children}
        </NotificationProviderClient>
    );
}
