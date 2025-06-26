"use client";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/ui/app-sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { RightDrawer } from "@/components/layout/right-drawer";
import Image from "next/image";
import { useSession } from "next-auth/react";

export default function DashboardLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const { data: session, status } = useSession();
    const jwtToken =
        session?.user?.payload?.token ||
        (session as any)?.accessToken ||
        session?.user?.accessToken;

    // TODO: If you need role-based rendering, fetch role client-side or pass as prop

    return (
        <>
            {role == "ROLE_ADMIN" && (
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
                                    <h6 className="text-btn-sm">Super Admin</h6>
                                </div>
                            </div>

                            <DirectNotificationPermission
                                appId={
                                    process.env.NEXT_PUBLIC_ONESIGNAL_APP_ID!
                                }
                                userRole="ADMIN"
                                showForRoles={["ADMIN"]}
                                autoRequestDelay={3000}
                            />
                            {children}
                        </div>
                    </main>
                </SidebarProvider>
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
        </>
    );
}
