"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FC } from "react";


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

export const NavbarItems: FC = () => {
    const pathname = usePathname();
    return (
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
    );
};
