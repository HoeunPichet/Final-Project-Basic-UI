import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { NotificationBing } from "iconsax-reactjs";
import { BottomDrawer } from "@/components/layout/bottom-drawer";
import { AdminNotification } from "@/components/feature/card/admin-notification";
import { X } from "lucide-react";
import { OwnerNotification } from "../feature/card/owner-notification";

export const RightDrawer: React.FC<{ isAdmin?: boolean }> = ({ isAdmin = true }) => {
    return (
        <Sheet>
            <SheetTrigger asChild>
                <div className="relative w-fit pt-1 cursor-pointer">
                    <NotificationBing variant="Outline" size={26} />
                    <span className="absolute -top-0.5 -right-4 text-xs rounded-full px-1 text-white bg-primary-700">99+</span>
                </div>
            </SheetTrigger>
            <SheetContent className="p-5 sm:max-w-xs w-full [&>button]:hidden">
                <SheetHeader className="p-0">
                    <div className="flex justify-between w-full items-center">
                        <SheetTitle className="text-btn-lg text-grey-900">Notifications</SheetTitle>
                        <div className="flex gap-2">
                            <BottomDrawer />
                            <SheetClose asChild>
                                <X size={24} className="stroke-grey-900 cursor-pointer" />
                            </SheetClose>
                        </div>
                    </div>
                </SheetHeader>

                {isAdmin && <AdminNotification />}
                {!isAdmin && <OwnerNotification />}
            </SheetContent>
        </Sheet>
    )
}
