"use client";

import { Facebook, SmsTracking, NotificationBing } from "iconsax-reactjs";
import React, { FC, useEffect, useState } from "react";
import { SwitchLanguage } from "@/components/feature/button/switch-language";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "../ui/button";
import { SearchInput } from "../feature/input/search-input";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { SessionManager } from "@/app/(website)/(auth)/_components/login";

// Define the navigation item type
type NavItem = {
    name: string;
    href: string;
};

const navigationItems: NavItem[] = [
    { name: "Explore", href: "/" },
    { name: "Museum", href: "/museum" },
    { name: "Events", href: "/events" },
    { name: "About us", href: "/about-us" },
    { name: "FAQ", href: "/faq" },
];

interface VisitorHeaderProps {
    sticky?: boolean;
}

export const VisitorHeader: FC<VisitorHeaderProps> = ({ sticky = false }) => {
    const pathname = usePathname();
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userName, setUserName] = useState("User");
    const [userRole, setUserRole] = useState<string | null>(null);

    useEffect(() => {
        // Check session status
        const checkSession = () => {
            const loggedIn = SessionManager.isLoggedIn();
            const role = SessionManager.getUserRole();
            const userInfo = SessionManager.getUserInfo();
            
            setIsLoggedIn(loggedIn);
            setUserRole(role);
            setUserName(userInfo?.name || "User");
        };

        // Initial check
        checkSession();

        // Set up interval to check session periodically
        const sessionCheckInterval = setInterval(checkSession, 30000); // Check every 30 seconds

        // Set up activity tracking for session refresh
        const handleActivity = () => {
            if (SessionManager.isLoggedIn()) {
                SessionManager.updateActivity();
            }
        };

        const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
        events.forEach(event => {
            document.addEventListener(event, handleActivity, { passive: true });
        });

        return () => {
            clearInterval(sessionCheckInterval);
            events.forEach(event => {
                document.removeEventListener(event, handleActivity);
            });
        };
    }, []);



    // Only show this header for visitors or non-logged-in users
    // If user has admin or museum-owner role, they should see their respective headers
    if (isLoggedIn && userRole && userRole !== 'visitor') {
        return null; // Don't render this header for non-visitor roles
    }

    return (
        <>
            <header className={`bg-primary-700 ${sticky ? "sticky top-0 z-50" : ""}`}>
                <article className="container h-10 flex items-center w-full justify-between pd-screen">
                    <div className="flex items-center gap-3">
                        <Facebook color="#ffffff" size={24} />
                        <SmsTracking color="#ffffff" size={24} />
                    </div>
                    <div className="flex items-center gap-4">

                        <SwitchLanguage color={"text-white"} />
                    </div>
                </article>
                <div className="bg-white w-full">
                    <div className="container h-24 flex items-center justify-between pd-screen">
                        <Link href={"/"} className="cursor-pointer">
                            <Image
                                src={"/logo.svg"}
                                width={70}
                                height={68}
                                alt="Logo"
                            />
                        </Link>
                        <section className="flex items-center gap-20">
                            <SearchInput />
                            <nav className="flex gap-7">
                                {navigationItems.map((item) => {
                                    const isActive =
                                        item.href === pathname ||
                                        (pathname.startsWith(item.href) && item.href !== "/");

                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            className={`transition-colors hover:text-primary-700 ${isActive
                                                ? "text-s2 text-primary-700"
                                                : "text-p1 text-black"
                                                }`}
                                        >
                                            {item.name}
                                        </Link>
                                    );
                                })}
                            </nav>
                            {isLoggedIn && userRole === 'visitor' ? (
                                <div className="flex gap-8 items-center">
                                    <div className="relative w-fit pt-1">
                                        <NotificationBing variant="Outline" size={26} />
                                        <span className="absolute -top-0.5 -right-4 text-xs rounded-full px-1 text-white bg-primary-700">
                                            99+
                                        </span>
                                    </div>
                                    
                                    {/* User Profile Dropdown */}
                                    <div className="relative group">
                                        <Link href={"/profile"}>
                                            <div className="flex items-center gap-2 rounded-full pr-3 py-1 bg-[#F3F3F3] hover:bg-gray-200 transition-colors">
                                                <Avatar>
                                                    <AvatarImage
                                                        src="https://github.com/shadcn.png"
                                                        alt="@shadcn"
                                                        className="w-10 h-10 object-cover rounded-full"
                                                    />
                                                </Avatar>
                                                <h6 className="text-btn-sm">{userName}</h6>
                                            </div>
                                        </Link>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex gap-5">
                                    <Link href={"/register"}>
                                        <Button size={"md"} className="w-26" variant={"outline"}>
                                            Sign up
                                        </Button>
                                    </Link>
                                    <Link href={"/login"}>
                                        <Button size={"md"} className="w-26">
                                            Login
                                        </Button>
                                    </Link>
                                </div>
                            )}
                        </section>
                    </div>
                </div>
            </header>
        </>
    );
};