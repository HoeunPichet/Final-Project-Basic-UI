"use client"

import { TextalignRight } from "iconsax-reactjs";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";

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

export const NavbarItems: React.FC<{ mobile?: boolean }> = ({ mobile = false }) => {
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

                    <nav ref={contentRef} className={`py-5 transition-all fixed z-60 h-screen overflow-y-auto overflow-x-hidden top-0 right-0 w-0 max-w-[85vw] bg-white shadow`}>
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
                                        className={`transition-colors rounded-md px-5 py-3 hover:text-primary-700 hover:bg-primary-50 ${isActive
                                            ? "text-s2 text-primary-700 bg-primary-50"
                                            : "text-p1 text-black"
                                            }`}
                                    >
                                        {t(item.translationKey)}
                                    </Link>
                                );
                            })}
                        </div>
                    </nav>
                </div>
            }
        </>
    );
};
