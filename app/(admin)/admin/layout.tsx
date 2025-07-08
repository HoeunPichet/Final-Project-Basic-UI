import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/ui/app-sidebar";
import { RightDrawer } from "@/components/layout/right-drawer";
import DirectNotificationPermission from "@/components/feature/onesignal/direct-notification-permission-props";
import { OneSignalLogoutHandler } from "@/components/feature/onesignal/onesignal-logout-handler";
import { getSession, getUserRole } from "@/utils/session";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import NotificationProvider from "@/components/feature/notification/notification-provider";
import { AccessDeny } from "@/components/feature/permission/access-deny";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const session = await getSession();
    if (typeof session === "undefined") redirect("/login");

    const role = await getUserRole();
    return (
        <NotificationProvider>
            {role == "ROLE_ADMIN" && (
                <>
                    <SidebarProvider>
                        <AppSidebar />
                        <main className="w-full">
                            <div className="w-full flex justify-between py-5 items-center px-7">
                                <SidebarTrigger />
                                <div className="flex gap-8">
                                    <RightDrawer isAdmin={true} />
                                    <div className="inline-flex items-center gap-2">
                                        <Avatar>
                                            <AvatarImage src="https://github.com/shadcn.png" />
                                            <AvatarFallback>CN</AvatarFallback>
                                        </Avatar>
                                        <h6 className="text-btn-sm">
                                            Super Admin
                                        </h6>
                                    </div>
                                </div>
                            </div>

                            {/* OneSignal Components */}
                            <OneSignalLogoutHandler />

                            <DirectNotificationPermission
                                appId={
                                    process.env.NEXT_PUBLIC_ONESIGNAL_APP_ID!
                                }
                                userRole="ADMIN"
                                showForRoles={["ADMIN"]}
                                autoRequestDelay={1000}
                            />
                            {children}
                        </main>
                    </SidebarProvider>
                </>
            )}
            {role != "ROLE_ADMIN" && (
                <AccessDeny />
            )}
        </NotificationProvider>
    );
}
