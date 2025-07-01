import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebarVisitor } from "@/components/ui/app-sidebar-visitor";
import { VisitorHeader } from "@/components/layout/visitor-header";
import NotFoundPage from "@/app/not-found";
import DirectNotificationPermission from "@/components/feature/onesignal/direct-notification-permission-props";
import { OneSignalLogoutHandler } from "@/components/feature/onesignal/onesignal-logout-handler";
import { getSession } from "@/utils/session";
import { apiRequest } from "@/utils/api";
import { ApiResponse } from "@/types/response";
import { SessionResponse } from "@/types/session";
import NotificationProvider from "@/components/feature/notification/notification-provider";

export default async function DashboardVisitorLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const session: SessionResponse | null = await getSession();
    let profileData = null;
    if (session) {
        try {
            const profileResponse = await apiRequest<ApiResponse<unknown>>(
                `/profile/visitor`,
                {
                    method: "GET",
                    headers: { "Content-Type": "application/json" },
                    fetchOptions: {
                        cache: "force-cache",
                        next: { tags: ["profile"] },
                    },
                }
            );
            if (profileResponse?.success && profileResponse?.payload) {
                profileData = profileResponse.payload;
                console.log(profileData);
            }
        } catch (error) {
            // handle error or leave profileData as null
            console.log(error);
        }
    }
    const role =
        session?.appUserRegister?.role ||
        session?.payload?.user?.appUserRegister?.role ||
        session?.payload?.user?.role;

    if (!session || role !== "ROLE_VISITOR") {
        return <NotFoundPage />;
    }

    return (
        <NotificationProvider>
            {role == "ROLE_VISITOR" && (
                <>
                    <div className="min-h-screen flex flex-col">
                        {/* Header - Fixed at top */}
                        <div className="flex-shrink-0 z-50 sticky top-0">
                            <VisitorHeader />
                        </div>
                        {/* Sidebar and Main Content - Below header */}
                        <div className="flex-1 flex">
                            <SidebarProvider>
                                <AppSidebarVisitor />
                                <main className="flex-1 min-h-0 w-full">
                                    {/* Mobile sidebar trigger - only visible on mobile */}
                                    <div className="lg:hidden p-4">
                                        <SidebarTrigger />
                                    </div>
                                    {/* Main content area with responsive padding */}
                                    <div className="h-full p-2 sm:p-3 md:p-4 lg:p-6 bg-[#F6F7FA]">
                                        <section className="bg-white p-3 sm:p-4 md:p-6 rounded-[10px] h-full overflow-auto">
                                            {children}
                                        </section>
                                    </div>
                                </main>
                            </SidebarProvider>
                        </div>
                    </div>
                    {/* Sidebar and Main Content - Below header */}
                    <div className="flex-1 flex">
                        <SidebarProvider>
                            <AppSidebarVisitor />
                            <main className="flex-1 min-h-0">
                                {/* Main content area with responsive padding */}
                                <div className="container h-full p-3 sm:p-4 md:p-6 lg:p-5 bg-[#F6F7FA]">
                                    <section className="bg-white p-6 rounded-[10px]">
                                        {children}
                                    </section>
                                </div>
                                <OneSignalLogoutHandler />
                                <DirectNotificationPermission
                                    appId={
                                        process.env
                                            .NEXT_PUBLIC_ONESIGNAL_APP_ID!
                                    }
                                    userRole="VISITOR"
                                    showForRoles={["VISITOR"]}
                                    autoRequestDelay={1000}
                                />
                            </main>
                        </SidebarProvider>
                    </div>
                </>
            )}
        </NotificationProvider>
    );
}
