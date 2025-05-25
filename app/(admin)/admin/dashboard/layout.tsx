import {SidebarProvider, SidebarTrigger} from "@/components/ui/sidebar";
import {AppSidebar} from "@/components/ui/app-sidebar";
import {ArrowRight2, NotificationBing} from "iconsax-reactjs";
import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar";

export default function DashboardLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>){
    return (
        <SidebarProvider>
            <AppSidebar />
            <main className="w-full">
                <div className="w-full flex justify-between py-5 items-center px-7">
                    <SidebarTrigger />
                    <div className="flex gap-8">
                        <div className="relative w-fit pt-1">
                            <NotificationBing variant="Outline" size={26} />
                            <span className="absolute -top-0.5 -right-4 text-xs rounded-full px-1 text-white bg-primary-700">99+</span>
                        </div>
                        <div className="inline-flex items-center gap-2">
                            <Avatar>
                                <AvatarImage src="https://github.com/shadcn.png" />
                                <AvatarFallback>CN</AvatarFallback>
                            </Avatar>
                            <h6 className="text-btn-sm">Super Admin</h6>
                        </div>
                    </div>
                </div>
                <div className="py-5 border-t border-gray-100 px-7 flex gap-3.5 items-center shadow-sm">
                    <h6 className="text-s1">Dashboard</h6>
                    <span className="text-grey-100 text-xl">|</span>
                    <div className="inline-flex items-center gap-2">
                        <h6 className="text-s2">Home</h6>
                        <ArrowRight2 color="var(--color-grey-400)" variant="Outline" size={16} />
                        <h6 className="text-s1 text-grey-400">Overview</h6>
                    </div>
                </div>
                {children}
            </main>
        </SidebarProvider>
    )
}
