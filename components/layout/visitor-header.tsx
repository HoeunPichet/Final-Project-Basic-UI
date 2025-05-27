"use client";

import { Facebook, SmsTracking } from "iconsax-reactjs";
import React, { FC } from "react";
import { SwitchLanguage } from "@/components/feature/button/switch-language";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "../ui/button";
import { SearchInput } from "../feature/input/search-input";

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

export const VisitorHeader: FC = () => {
    const pathname = usePathname();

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
                        <Link href={"/"} className="custor-pointer">
                        <Image
                            src={"/logo.svg"}
                            width={57}
                            height={68}
                            alt="Logo"
                        />
                        </Link>
                        <section className="flex items-center gap-20">
                            <SearchInput />
                            <nav className="flex gap-7">
                                {navigationItems.map((item) => {
                                    const isActive: boolean = item.href == pathname || (pathname.startsWith(item.href) && item.href != "/");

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
                            <div className="flex gap-5">
                                <Link href={"/register"}>
                                    <Button
                                        
                                        size={"md"}
                                        className="w-26"
                                        variant={"outline"}
                                    >
                                        Sign up
                                    </Button>
                                </Link>
                                <Link href={"/login"}>
                                    <Button size={"md"} className="w-26">
                                        Login
                                    </Button>
                                </Link>
                            </div>
                        </section>
                    </div>
                </div>
            </header>
        </>
    );
};
