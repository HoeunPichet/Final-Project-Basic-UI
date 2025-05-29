import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { NotificationBing } from "iconsax-reactjs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AppSidebarOwer } from "@/components/ui/app-sidebar-owner";
import { Suspense } from "react";

export default function DashboardLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <SidebarProvider>
            <AppSidebarOwer />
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
                            <h6 className="text-btn-sm">Museum Owner</h6>
                        </div>
                    </div>
                </div>
                <Suspense fallback={<div>Loading...</div>}>
                    {children}
                </Suspense>
            </main>
        </SidebarProvider>
    )
}
