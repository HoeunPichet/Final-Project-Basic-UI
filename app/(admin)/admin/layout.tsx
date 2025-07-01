import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/ui/app-sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { RightDrawer } from "@/components/layout/right-drawer";
import Image from "next/image";
import { getUserRole } from "@/utils/session";
import DirectNotificationPermission from "@/components/feature/onesignal/direct-notification-permission-props";
import { OneSignalLogoutHandler } from "@/components/feature/onesignal/onesignal-logout-handler";
import { NotificationProvider } from "@/components/feature/notification/notification-provider";

export default async function DashboardLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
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
                <div className="w-full h-screen flex flex-col gap-3 items-center justify-center">
                    <h5 className="text-h5 text-primary-700">
                        Permission Denied
                    </h5>
                    <p className="text-grey-800">
                        You don&apos;t have permission to view this feature.
                    </p>
                    <Image
                        src={"/images/unauthorize.jpg"}
                        className="h-1/2 max-h-72 w-auto"
                        width={2000}
                        height={2000}
                        alt="Access Denied"
                        priority
                    />
                </div>
            )}
        </NotificationProvider>
    );
}
