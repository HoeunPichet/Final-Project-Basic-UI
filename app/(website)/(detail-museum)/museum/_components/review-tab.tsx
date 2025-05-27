// ReviewTab.tsx
"use client"
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FC, useState, ReactNode } from "react";

interface ReviewTabProps {
    content: ReactNode;
}

export const ReviewTab: FC<ReviewTabProps> = ({ content }) => {
    const [activeTab, setActiveTab] = useState("recent");
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const tabs = [
        { id: "recent", label: "Most Recently" },
        { id: "high", label: "Highest Rated" },
        { id: "low", label: "Lowest Rated" },
    ];

    const switchTab = (tabId: string) => {
        setActiveTab(tabId);

        const params = new URLSearchParams(searchParams.toString());
        params.set('sort', tabId);

        // Update URL without scrolling
        router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    };

    return (
        <>
            <div className="flex gap-5 items-center pb-8 border-b border-gray-300">
                <Label htmlFor="sortby">Sort by:</Label>
                {tabs.map((tab) => (
                    <Button
                        key={tab.id}
                        type="button"
                        onClick={() => switchTab(tab.id)}
                        variant={activeTab === tab.id ? "default" : "ghost"}
                    >
                        {tab.label}
                    </Button>
                ))}
            </div>

            {/* Display tab content */}
            {content}
        </>
    );
};
