"use client"

import Link from "next/link";
import { usePathname, useParams } from "next/navigation";
import { FC } from "react"

type tabbarItem = {
    name: string;
    href: string;
};

export const MuseumTabbar: FC = () => {
    const pathname = usePathname();
    const params = useParams();
    const museumId = params['museum-id'];

    const tabbarItems: tabbarItem[] = [
        { name: "Overview", href: `/museum/${museumId}` },
        { name: "Zones", href: `/museum/${museumId}/zones` },
        { name: "Events", href: `/museum/${museumId}/events` },
        { name: "Reviews", href: `/museum/${museumId}/reviews` },
    ];

    return (
        <nav className="border-b border-grey-100 w-full flex gap-8">
            {tabbarItems.map((item) => {
                const isActive: boolean = item.href == pathname || (pathname.startsWith(item.href) && item.href != `/museum/${museumId}`);

                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`transition-colors text-s2 px-3 py-5 border-b-3 hover:border-primary-700 hover:text-primary-700 ${isActive
                            ? "text-primary-700 border-primary-700"
                            : "text-grey-900 border-transparent"
                            }`}
                    >
                        {item.name}
                    </Link>
                );
            })}
        </nav>
    );
}
