"use client";

import { SearchNormal } from "iconsax-reactjs";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { FC, useEffect, useState } from "react";

export const SearchTable: FC = () => {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const router = useRouter();
    const [query, setQuery] = useState(searchParams.get("search") || "");

    // Update the URL when query changes
    useEffect(() => {
        const delayDebounce = setTimeout(() => {
            const params = new URLSearchParams(searchParams.toString());
            if (query.trim()) {
                params.set("search", query.trim());
            } else {
                params.delete("search");
            }
            params.set("page", "1"); // Always reset page on new search
            router.push(`${pathname}?${params.toString()}`);
        }, 500); // debounce (500ms)

        return () => clearTimeout(delayDebounce); // cancel timeout if user types again
    }, [query]);

    return (
        <div className="relative border border-grey-400 rounded-sm h-12 flex items-center px-3">
            <SearchNormal size={18} className="[&>*]:stroke-grey-400" />
            <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="outline-none px-3 w-60 placeholder:text-grey-400"
                placeholder="Search"
            />
        </div>
    );
};
