import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebarOwer } from "@/components/ui/app-sidebar-owner";
import { RightDrawer } from "@/components/layout/right-drawer";
import ProfileMuseum from "./museum/_components/profile-museum";
import { getSession, getUserRole } from "@/utils/session";
import DirectNotificationPermission from "@/components/feature/onesignal/direct-notification-permission-props";
import { OneSignalLogoutHandler } from "@/components/feature/onesignal/onesignal-logout-handler";
import NotificationProvider from "@/components/feature/notification/notification-provider";
import { AccessDeny } from "@/components/feature/permission/access-deny";
import { redirect } from "next/navigation";

export default async function MuseumOwnerLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const session = await getSession();
    if (typeof session === "undefined") redirect("/login");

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
                <AccessDeny />
            )}
        </NotificationProvider>
    );
}
