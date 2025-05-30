"use client";

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"
import { usePathname, useRouter } from "next/navigation";
import { Heart, LogoutCurve, Ticket2, User } from "iconsax-reactjs";

import { clsx } from "clsx";
import Link from "next/link";
import { SessionManager } from "@/app/(website)/(auth)/_components/login";
import { toast } from "react-toastify";

// Menu items.
const items = [
    {
        title: "My Profile",
        url: "/profile",
        icon: User,
    },
    {
        title: "Favorite Museums",
        url: "/profile/favorite-museum",
        icon: Heart,
    },
    {
        title: "Booking History",
        url: "/profile/booking-history",
        icon: Ticket2,
    },
]

export function AppSidebarVisitor() {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = () => {
        try {
            // Get user info before clearing session
            const userInfo = SessionManager.getUserInfo();

            // Clear the session
            SessionManager.clearSession();

            // Show logout message
            if (userInfo?.name) {
                toast.success(`Goodbye ${userInfo.name}! You've been logged out.`);
            } else {
                toast.success("You've been logged out successfully.");
            }
            // Redirect to login page
            router.push("/login");
        } catch (error) {
            console.error("Logout error:", error);
            toast.error("An error occurred during logout");
            // Still redirect to login even if there's an error
            router.push("/login");
        }
    }
    // Function to check if a menu item is active
    const isActiveRoute = (itemUrl: string) => {
        // Exact match for dashboard root
        if (itemUrl === "/profile") {
            return pathname === "/profile";
        }
        // For other routes, check if pathname starts with the item URL
        return pathname.startsWith(itemUrl);
    };

    return (
        <Sidebar className="border-none rounded-md fixed top-0 left-0">
            <SidebarContent className="mt-40">
                <SidebarGroup className="flex flex-col justify-between h-full gap-3.5">
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {items
                                .filter((item) => item.title !== "Overview")
                                .map((item) => {
                                    const isActive = isActiveRoute(item.url);
                                    return (
                                        <SidebarMenuItem
                                            key={item.title}
                                            className={clsx("flex items-center", isActive && " text-primary-700 text-p2")}
                                        >
                                            {/* Red bar for active item */}
                                            <div className={clsx(
                                                "w-1.5 h-10 rounded-r-full transition-all",
                                                isActive ? "bg-primary-700" : "bg-transparent"
                                            )}></div>

                                            <SidebarMenuButton className={clsx(" hover:text-primary-700")}>
                                                <Link href={item.url} className="flex items-center gap-4 p-2">
                                                    <item.icon className={clsx(
                                                        "text-p2",
                                                        isActive && "text-primary-700"
                                                    )} variant="Outline" size={24} />
                                                    <span
                                                        className={clsx(
                                                            "text-p2",
                                                            isActive && "text-primary-700"
                                                        )}
                                                    >
                                                        {item.title}
                                                    </span>
                                                </Link>
                                            </SidebarMenuButton>
                                        </SidebarMenuItem>
                                    )
                                })
                            }
                        </SidebarMenu>
                    </SidebarGroupContent>
                    <SidebarFooter>
                        <div className="flex items-center gap-2 px-6 py-2 cursor-pointer hover:bg-grey-50 rounded-md" onClick={handleLogout}>
                            <LogoutCurve size={24} color="#B50000" />
                            <span className="text-p2 text-primary-700">Logout</span>
                        </div>
                    </SidebarFooter>
                </SidebarGroup>
            </SidebarContent>
        </Sidebar>
    )
}
