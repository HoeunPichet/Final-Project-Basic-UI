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
import { Bank, Eye, LogoutCurve, Profile2User } from "iconsax-reactjs";

import { clsx } from "clsx";
import Link from "next/link";
import { SessionManager } from "@/app/(website)/(auth)/_components/login";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

// Menu items.
const items = [
    {
        title: "Overview",
        url: "/admin/overview",
        icon: Eye,
    },
    {
        title: "Museum",
        url: "/admin/museum",
        icon: Bank,
    },
    {
        title: "Visitor",
        url: "/admin/visitor",
        icon: Profile2User,
    },
]

export function AppSidebar() {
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
  };
    return (
        <Sidebar className="[&>*]:bg-white pt-5">
            <div className="flex justify-center w-full">
                <Image src="/logo.svg" width={79} height={92} alt="Logo" />
            </div>
            <SidebarContent className="px-5 mt-5 hover-custom-scrollbar">
                <SidebarGroup className="flex flex-col gap-3.5">
                    <h6 className="text-s2">Dashboard</h6>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {items
                                .filter((item) => item.title === "Overview")
                                .map((item) => {
                                    const isActive = pathname.startsWith(item.url)
                                    return (
                                        <SidebarMenuItem
                                            key={item.title}
                                            className={clsx(
                                                isActive &&
                                                "bg-primary-50 rounded-sm"
                                            )}
                                        >
                                            <SidebarMenuButton className={clsx("hover:bg-primary-50 hover:text-primary-700 p-0 h-10")}>
                                                <Link href={item.url} className="flex items-center gap-2 w-full h-full px-5 rounded-sm">
                                                    <item.icon color="var(--color-primary-700)" variant="Outline" size={20} />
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
                <SidebarGroup className="flex flex-col gap-3.5">
                    <h6 className="text-s2">User Management</h6>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {items
                                .filter((item) => item.title !== "Overview")
                                .map((item) => {
                                    const isActive = pathname.startsWith(item.url)
                                    return (
                                        <SidebarMenuItem
                                            key={item.title}
                                            className={clsx(
                                                isActive &&
                                                "bg-primary-50 rounded-sm"
                                            )}
                                        >
                                            <SidebarMenuButton className={clsx("hover:bg-primary-50 hover:text-primary-700 p-0 h-10")}>
                                                <Link href={item.url} className="flex items-center gap-2 w-full h-full px-5 rounded-sm">
                                                    <item.icon color="var(--color-primary-700)" variant="Outline" size={20} />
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
            <div className="px-7 pb-5">
                <div className="rounded-sm px-5 h-10 flex items-center gap-2 hover:bg-primary-50 group/logout cursor-pointer" onClick={handleLogout}>
                    <LogoutCurve size={20} className="[&>*]:stroke-primary-700" />
                    <span className="text-p2 text-black group-hover/logout:text-primary-700">Logout</span>
                </div>
            </div>
        </Sidebar>
    )
}
