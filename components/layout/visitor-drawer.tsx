"use client"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { NotificationBing } from "iconsax-reactjs";
import { FC, useState } from "react";
import { NotificationStatus } from "@/components/feature/notification/notification-status";
import { VisitorNotification } from "@/components/feature/card/visitor-notification";
import { useNotificationContext } from "@/components/feature/notification/notification-provider";

function VisitorNotificationContent() {
    const { unreadCount } = useNotificationContext();
    const [isRead, setIsRead] = useState(false);

    return (
        <Sheet>
            <SheetTrigger asChild>
                <div className="relative w-fit pt-1 cursor-pointer">
                    <NotificationBing variant="Outline" size={26} />
                    {unreadCount > 0 && (
                        <span className="absolute -top-0.5 -right-4 text-xs rounded-full px-1 text-white bg-primary-700 min-w-[20px] text-center">
                            {unreadCount > 99 ? "99+" : unreadCount}
                        </span>
                    )}
                </div>
            </SheetTrigger>
            <SheetContent className="py-5 max-w-9/10 min-[450px]:max-w-sm sm:max-w-md w-full rounded-tl-md rounded-bl-md [&>button]:hidden">
                <SheetHeader className="p-0">
                    <SheetTitle className="sr-only">Notifications</SheetTitle>
                    <NotificationStatus onMarkAllAsRead={() => setIsRead(true)} />
                </SheetHeader>

                <div className="mt-4">
                    <VisitorNotification mark={isRead} />
                </div>
            </SheetContent>
        </Sheet>
    );
}

export const VisitorDrawer: FC = () => {
    return <VisitorNotificationContent />;
}
