import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import {NotificationBing} from "iconsax-reactjs";
import {BottomDrawer} from "@/components/layout/bottom-drawer";
import {AdminNotificationCard} from "@/components/layout/admin-notification-card";

export function RightDrawer() {
    return (
        <Sheet>
            <SheetTrigger asChild>
                <div className="relative w-fit pt-1 cursor-pointer">
                    <NotificationBing variant="Outline" size={26} />
                    <span className="absolute -top-0.5 -right-4 text-xs rounded-full px-1 text-white bg-primary-700">99+</span>
                </div>
            </SheetTrigger>
            <SheetContent className="py-4">
                <SheetHeader>
                    <div className="flex justify-between w-full pe-7 items-center">
                        <SheetTitle className="text-btn-lg">Notifications</SheetTitle>
                        <BottomDrawer />
                    </div>
                </SheetHeader>

                <div>
                    <AdminNotificationCard />
                </div>

                {/*<div className="grid gap-4 py-4">*/}
                {/*    <div className="grid grid-cols-4 items-center gap-4">*/}
                {/*        <Label htmlFor="name" className="text-right">*/}
                {/*            Name*/}
                {/*        </Label>*/}
                {/*        <Input id="name" value="Pedro Duarte" className="col-span-3" />*/}
                {/*    </div>*/}
                {/*    <div className="grid grid-cols-4 items-center gap-4">*/}
                {/*        <Label htmlFor="username" className="text-right">*/}
                {/*            Username*/}
                {/*        </Label>*/}
                {/*        <Input id="username" value="@peduarte" className="col-span-3" />*/}
                {/*    </div>*/}
                {/*</div>*/}
                <SheetFooter>
                    <SheetClose asChild>
                        <Button type="submit">Save changes</Button>
                    </SheetClose>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    )
}
