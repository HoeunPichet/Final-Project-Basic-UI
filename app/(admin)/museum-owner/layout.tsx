import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebarOwer } from "@/components/ui/app-sidebar-owner";
import { RightDrawer } from "@/components/layout/right-drawer";
import ProfileMuseum from "./museum/_components/profile-museum";
import Image from "next/image";
import { useSession } from "next-auth/react";

export default function MuseumOwnerLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const { data: session, status } = useSession();
    const jwtToken = session?.user?.payload?.token || (session as any)?.accessToken || session?.user?.accessToken;

    // TODO: If you need role-based rendering, fetch role client-side or pass as prop

    return (
        <>
            {/* TODO: Add sidebar, main, and other layout elements as needed */}
            {children}
        </>
    );
}
