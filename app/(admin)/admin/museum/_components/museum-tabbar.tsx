"use client"

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FC } from "react"

type tabbarItem = {
    name: string;
    href: string;
    tab: string;
};

type TabCounts = {
    all: number;
    request: number;
    approve: number;
};

type MuseumTabbarProps = {
    tabCounts?: TabCounts;
};

export const MuseumTabbar: FC<MuseumTabbarProps> = ({ tabCounts = { all: 0, request: 0, approve: 0 } }) => {
    const searchParams = useSearchParams();
    const currentTab = searchParams.get('tab') || "all";

    const tabbarItems: tabbarItem[] = [
        { name: "All Museums", href: "/admin/museum", tab: "all" },
        { name: "New Requests", href: "/admin/museum?tab=request", tab: "request" },
        { name: "Approvals", href: "/admin/museum?tab=approve", tab: "approve" },
    ];

    const getTabCount = (tab: string): number => {
        switch (tab) {
            case "all":
                return tabCounts.all;
            case "request":
                return tabCounts.request;
            case "approve":
                return tabCounts.approve;
            default:
                return 0;
        }
    };

    return (
        <nav className="border-b border-grey-100 w-full flex gap-8">
            {tabbarItems.map((item) => {
                const isActive: boolean = item.name == "All Museums" ? item.tab == currentTab : item.tab.startsWith(currentTab);
                const count = getTabCount(item.tab);

                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`transition-colors text-s2 px-3 py-5 relative border-b-3 hover:border-primary-700 hover:text-primary-700 ${isActive
                            ? "text-primary-700 border-primary-700"
                            : "text-grey-900 border-transparent"
                            }`}
                    >
                        {item.name}
                        {/* Show count for all tabs, but make it more prominent for requests */}
                        {item.tab == "request" && count > 0 && (
                            <div className="absolute top-0 right-0 px-2 py-px rounded-2xl flex items-center justify-center bg-primary-700">
                                <span className="text-c3 text-white pt-px">{count}</span>
                            </div>
                        )}
                        {/* Optional: Show count for other tabs in a more subtle way */}
                        {/* {item.tab !== "request" && (
                            <span className="ml-1 text-grey-400">({count})</span>
                        )} */}
                    </Link>
                );
            })}
        </nav>
    );
}