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

// Helper function to get cookie value in client-side
function getCookie(name: string): string | null {
    if (typeof document === 'undefined') return null;

    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) {
        return parts.pop()?.split(';').shift() || null;
    }
    return null;
}

export const VisitorHeader: FC = () => {
    const pathname = usePathname();
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userName, setUserName] = useState("User");

    useEffect(() => {
        // Check for any of your authentication cookies
        const authToken = getCookie("auth-token");
        const sessionToken = getCookie("session-token");
        const userData = getCookie("user-data");

        // User is logged in if any of these cookies exist
        const loggedIn = !!(authToken || sessionToken || userData);
        setIsLoggedIn(loggedIn);

        // Parse user data if available
        if (userData && loggedIn) {
            try {
                const parsedUserData = JSON.parse(decodeURIComponent(userData));
                setUserName(parsedUserData.name || "User");
            } catch (error) {
                console.error("Error parsing user data:", error);
                setUserName("User");
            }
        }
    }, []);

    return (
        <>
            <header className="bg-primary-700">
                  <article className="container h-10 flex items-center w-full justify-between pd-screen">
                                    <div className="flex items-center gap-3">
                                        <Facebook color="#ffffff" size={24} />
                                        <SmsTracking color="#ffffff" size={24} />
                                    </div>
                                    <div className="flex items-center">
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
                            {isLoggedIn ? (
                                <div className="flex gap-8 items-center">
                                    <div className="relative w-fit pt-1">
                                        <NotificationBing variant="Outline" size={26} />
                                        <span className="absolute -top-0.5 -right-4 text-xs rounded-full px-1 text-white bg-primary-700">
                                            99+
                                        </span>
                                    </div>  
                                    <Link href={"/profile"}>
                                        <div className="flex items-center gap-2 rounded-full pr-3 py-1 bg-[#F3F3F3]">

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