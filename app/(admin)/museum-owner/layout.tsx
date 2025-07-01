import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebarOwer } from "@/components/ui/app-sidebar-owner";
import { RightDrawer } from "@/components/layout/right-drawer";
import ProfileMuseum from "./museum/_components/profile-museum";
import { getUserRole } from "@/utils/session";
import Image from "next/image";
import { NotificationProvider } from "@/components/feature/notification/notification-provider";
import DirectNotificationPermission from "@/components/feature/onesignal/direct-notification-permission-props";
import { OneSignalLogoutHandler } from "@/components/feature/onesignal/onesignal-logout-handler";

export default async function MuseumOwnerLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const role = await getUserRole();

    return (
        <NotificationProvider>
            {role == "ROLE_MUSEUM_OWNER" && (
                <>
                    <SidebarProvider>
                        <AppSidebarOwer />
                        <main className="w-full">
                            <div className="w-full flex justify-between py-5 items-center px-7">
                                <SidebarTrigger />
                                <div className="flex gap-8">
                                    <RightDrawer isAdmin={false} />
                                    <ProfileMuseum />
                                </div>
                            </div>
                            {children}
                            <OneSignalLogoutHandler />
                            <DirectNotificationPermission
                                appId={process.env.NEXT_PUBLIC_ONESIGNAL_APP_ID!}
                                userRole="MUSEUM_OWNER"
                                showForRoles={["MUSEUM_OWNER"]}
                                autoRequestDelay={3000}
                            />
                        
                        </main>
                    </SidebarProvider>
                </>
            )}
            {role != "ROLE_MUSEUM_OWNER" && (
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
