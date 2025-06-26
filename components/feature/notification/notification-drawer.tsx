"use client";

import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { NotificationBadge } from "./notification-badge";
import { NotificationStatus } from "./notification-status";
import { NotificationList } from "./notification-list";
import { useNotificationContext } from "./notification-provider";

interface NotificationDrawerProps {
    className?: string;
    maxHeight?: string;
    showConnectionStatus?: boolean;
}

export function NotificationDrawer({ 
    className = "",
    maxHeight = "max-h-[70vh]",
    showConnectionStatus = true
}: NotificationDrawerProps) {
    const { unreadCount } = useNotificationContext();

    return (
        <Sheet>
            <SheetTrigger asChild>
                <div className={className}>
                    <NotificationBadge />
                </div>
            </SheetTrigger>
            
            <SheetContent className="py-5 sm:max-w-md w-full [&>button]:hidden rounded-tl-md rounded-bl-md">
                <SheetHeader className="p-0">
                    <SheetTitle className="sr-only">Notifications</SheetTitle>
                    <NotificationStatus showConnectionStatus={showConnectionStatus} />
                </SheetHeader>

                <div className="mt-4">
                    <NotificationList maxHeight={maxHeight} />
                </div>
            </SheetContent>
        </Sheet>
    );
} 