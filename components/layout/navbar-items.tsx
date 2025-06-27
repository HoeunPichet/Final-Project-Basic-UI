"use client"

import { TextalignRight } from "iconsax-reactjs";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { Button } from "../ui/button";
import { Logout } from "../feature/popuop/logout";

type NavItem = {
    name: string;
    href: string;
    translationKey: string;
};

const navigationItems: NavItem[] = [
    { name: "Explore", href: "/", translationKey: "explore" },
    { name: "Museum", href: "/museum", translationKey: "museum" },
    { name: "Events", href: "/events", translationKey: "event" },
    { name: "About us", href: "/about-us", translationKey: "about us" },
    { name: "FAQ", href: "/faq", translationKey: "faq" },
];

type NavbarItemProps = {
    mobile?: boolean;
    visitorId?: string | null;
    profile?: string | null;
    username?: string | null;
    email?: string | null;
}

export const NavbarItems: React.FC<NavbarItemProps> = ({ mobile = false, visitorId = null, profile = null, username = null, email = null }) => {
    const pathname = usePathname();
    const t = useTranslations('navigation');
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const bgRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    // Hide and show navbar
    const toggleNabbar = () => {
        const bg = bgRef.current;
        const content = contentRef.current;
        if (!content || !bg) return;

        content.style.width = isOpen ? "0px" : `20rem`;

        if (isOpen) {
            bg.classList.add("hidden");
            bg.classList.remove("fixed");
        } else {
            bg.classList.remove("hidden");
            bg.classList.add("fixed");
        }

        setIsOpen(!isOpen);
    }

    return (
        <>
            {!mobile &&
                <nav className="hidden xl:flex gap-7">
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
                                {t(item.translationKey)}
                            </Link>
                        );
                    })}
                </nav>
            }

            {mobile &&
                <div className="w-full grid xl:hidden">
                    <button
                        type="button"
                        className="cursor-pointer p-2 rounded-md hover:bg-grey-50"
                        onClick={toggleNabbar}>
                        <TextalignRight />
                    </button>

                    <div ref={bgRef} className="hidden top-0 left-0 z-60 bg-black/30 w-full h-screen" onClick={toggleNabbar}></div>

                    <nav ref={contentRef} className={`py-5 transition-all duration-500 fixed z-60 h-screen overflow-y-auto overflow-x-hidden top-0 right-0 w-0 max-w-[85vw] bg-white shadow`}>
                        {visitorId ? (
                            <div className="px-5 w-full">
                                <Link href={"/profile"} className="flex items-center gap-3 px-3 py-2 rounded-lg bg-grey-50 hover:bg-grey-100">
                                    <div className="w-10 h-10 shrink-0">
                                        <Image
                                            src={profile!}
                                            className="w-full h-full border-2 rounded-full object-cover"
                                            alt={username!}
                                            width={80}
                                            height={80}
                                        />
                                    </div>
                                    <div className="flex flex-col">
                                        <p className="text-s2 text-grey-900 line-clamp-1">{username}</p>
                                        <span className="text-p5 text-grey-400 line-clamp-1">{email}</span>
                                    </div>
                                </Link>
                            </div>
                        ) : (
                            <div className="flex justify-center">
                                <Link href={"/"} className="cursor-pointer shrink-0">
                                    <Image
                                        className="h-[60px] w-auto sm:w-[70px] sm:h-[68px]"
                                        src={"/logo.svg"}
                                        width={70}
                                        height={68}
                                        alt="Logo"
                                    />
                                </Link>
                            </div>
                        )}

                        <div className="flex flex-col gap-1 p-5">
                            {navigationItems.map((item) => {
                                const isActive =
                                    item.href === pathname ||
                                    (pathname.startsWith(item.href) && item.href !== "/");

                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={toggleNabbar}
                                        className={`transition-colors rounded-md px-5 py-2.5 hover:text-primary-700 hover:bg-primary-50 ${isActive
                                            ? "text-s2 text-primary-700 bg-primary-50"
                                            : "text-p1 text-black"
                                            }`}
                                    >
                                        {t(item.translationKey)}
                                    </Link>
                                );
                            })}
                        </div>
                        {visitorId ? (
                            <div className="grid w-full px-5 absolute bottom-0 left-0">
                                <div className="grid gap-3 py-5 border-t">
                                    <Logout isButton={true} />
                                </div >
                            </div >
                        ) : (
                            <div className="grid w-full px-5 absolute bottom-0 left-0">
                                <div className="grid gap-3 py-5 border-t">
                                    <Link href={"/register"}>
                                        <Button size={"md"} className="w-full" variant={"outline"}>
                                            Sign up
                                        </Button>
                                    </Link>
                                    <Link href={"/login"}>
                                        <Button size={"md"} className="w-full">
                                            Login
                                        </Button>
                                    </Link>
                                </div >
                            </div >
                        )}
                    </nav >
                </div >
            }
        </>
    );
};
