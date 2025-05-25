"use client";

import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Heart, Ticket2, User } from "iconsax-reactjs";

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
    return (
        <Sidebar>
            <div className="flex justify-center w-full">
                <Image src="/logo.svg" width={79} height={92} alt="Logo" />
            </div>
            <SidebarContent>
                <SidebarGroup className="flex flex-col gap-3.5">
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {items
                                .filter((item) => item.title !== "Overview")
                                .map((item) => {
                                    const isActive = pathname === item.url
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
                </SidebarGroup>
            </SidebarContent>
        </Sidebar>
    )
}
