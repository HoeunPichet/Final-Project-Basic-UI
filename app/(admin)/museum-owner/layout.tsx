import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebarOwer } from "@/components/ui/app-sidebar-owner";
import { RightDrawer } from "@/components/layout/right-drawer";
import ProfileMuseum from "./museum/_components/profile-museum";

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
                        <RightDrawer isAdmin={false} />
                        <ProfileMuseum/>
                    </div>
                </div>
                {children}
            </main>
        </SidebarProvider>
    )
}
