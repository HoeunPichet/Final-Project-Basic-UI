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
import { usePathname } from "next/navigation";
import { Heart, LogoutCurve, Ticket2, User } from "iconsax-reactjs";

import { clsx } from "clsx";
import Link from "next/link";

// Menu items.
const items = [
    {
        title: "My Profile",
        url: "/dashboard",
        icon: User,
    },
    {
        title: "Favorite Museums",
        url: "/dashboard/favorite-museum",
        icon: Heart,
    },
    {
        title: "Booking History",
        url: "/dashboard/booking-history",
        icon: Ticket2,
    },
]

export function AppSidebarVisitor() {
    const pathname = usePathname();

    // Function to check if a menu item is active
    const isActiveRoute = (itemUrl: string) => {
        // Exact match for dashboard root
        if (itemUrl === "/dashboard") {
            return pathname === "/dashboard";
        }
        // For other routes, check if pathname starts with the item URL
        return pathname.startsWith(itemUrl);
    };

    return (
        <Sidebar className="border-r border-gray-200 shadow-600 rounded-md sticky top-0 left-0">
            <SidebarContent className="mt-5">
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
                            <Link href="/logout" className="flex items-center gap-2 px-6"> 
                            <LogoutCurve size={24} color="#B50000" />
                                <span className="text-p2 text-primary-700">Logout</span>
                            </Link>
                    </SidebarFooter>
                </SidebarGroup>
            </SidebarContent>
        </Sidebar>
    )
}