"use client"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { NotificationBing, SmsStar } from "iconsax-reactjs";
import { FC } from "react";
import { NotificationProvider } from "@/components/feature/notification/notification-provider";
import { NotificationStatus } from "@/components/feature/notification/notification-status";
import { NotificationList } from "@/components/feature/notification/notification-list";
import { useNotificationContext } from "@/components/feature/notification/notification-provider";

function VisitorNotificationContent() {
    const { unreadCount } = useNotificationContext();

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
            <SheetContent className="py-5 max-w-9/10 min-[450px]:max-w-sm sm:max-w-md w-full [&>button]:hidden rounded-tl-md rounded-bl-md">
                <SheetHeader className="p-0">
                    <SheetTitle className="sr-only">Notifications</SheetTitle>
                    <NotificationStatus />
                </SheetHeader>

                <div className="mt-4">
                    <NotificationList maxHeight="max-h-[60vh]" />
                </div>
            </SheetContent>
        </Sheet>
    );
}

export const VisitorDrawer: FC = () => {
    return (
        <NotificationProvider>
            <VisitorNotificationContent />
        </NotificationProvider>
    );
}
