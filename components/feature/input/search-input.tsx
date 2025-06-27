"use client"

import { Button } from "@/components/ui/button";
import { MuseumDetailProps } from "@/types/museum";
import { ApiResponse } from "@/types/response";
import { SearchNormal } from "iconsax-reactjs";
import React, { FC, useState, useEffect, useRef } from "react";
import { useTranslations } from "use-intl";
import { SmartImage } from "../fallback/smart-image";
import Link from "next/link";

interface SearchInputProps {
    onResultSelect?: (result: MuseumDetailProps) => void;
    searchEndpoint?: string; // API endpoint for search
    minSearchLength?: number;
}

export const SearchInput: FC<SearchInputProps> = ({
    onResultSelect,
    searchEndpoint = "/museums/filter",
    minSearchLength = 1
}) => {
    const t = useTranslations("explore");

    // State management
    const [searchTerm, setSearchTerm] = useState("");
    const [results, setResults] = useState<MuseumDetailProps[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(-1);

    // Refs
    const inputRef = useRef<HTMLInputElement>(null);
    const resultsRef = useRef<HTMLDivElement>(null);
    const debounceRef = useRef<NodeJS.Timeout | null>(null);

    // Debounced search function
    const searchData = async (query: string) => {
        if (query.length < minSearchLength) {
            setResults([]);
            return;
        }

        setIsLoading(true);

        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${searchEndpoint}?search=${encodeURIComponent(query)}&page=1&size=10&museumSort=popular&status=APPROVED`);
        const data: ApiResponse<{ items: MuseumDetailProps[] }> = await response.json();
        const items = data?.payload?.items || [];

        setResults(items);
        setIsLoading(false);
    };

    // Handle input change with debouncing
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchTerm(value);
        setSelectedIndex(-1);

        // Clear previous debounce
        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
        }

        // Debounce search
        debounceRef.current = setTimeout(() => {
            searchData(value);
        }, 300);
    };

    // Handle keyboard navigation
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (!results.length) return;

        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                setSelectedIndex(prev =>
                    prev < results.length - 1 ? prev + 1 : 0
                );
                break;

            case 'ArrowUp':
                e.preventDefault();
                setSelectedIndex(prev =>
                    prev > 0 ? prev - 1 : results.length - 1
                );
                break;

            case 'Enter':
                e.preventDefault();
                if (selectedIndex >= 0) {
                    handleResultSelect(results[selectedIndex]);
                } else if (results.length > 0) {
                    handleResultSelect(results[0]);
                }
                break;

            case 'Escape':
                setIsFocused(false);
                inputRef.current?.blur();
                break;
        }
    };

    // Handle result selection
    const handleResultSelect = (result: MuseumDetailProps) => {
        setSearchTerm(result?.name || "");
        setIsFocused(false);
        setResults([]);
        onResultSelect?.(result);
    };

    // Handle form submission
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (results.length > 0) {
            handleResultSelect(results[0]);
        }
    };

    // Click outside to close
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                resultsRef.current &&
                !resultsRef.current.contains(event.target as Node) &&
                !inputRef.current?.contains(event.target as Node)
            ) {
                setIsFocused(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Cleanup debounce on unmount
    useEffect(() => {
        return () => {
            if (debounceRef.current) {
                clearTimeout(debounceRef.current);
            }
        };
    }, []);

    const showResults = isFocused && (results.length > 0 || isLoading) && searchTerm.length >= minSearchLength;

    return (
        <form className="relative z-50" onSubmit={handleSubmit}>
            <div className="bg-grey-50 relative rounded-sm h-12 flex items-center px-1">
                <input
                    ref={inputRef}
                    type="text"
                    value={searchTerm}
                    onChange={handleInputChange}
                    onFocus={() => setIsFocused(true)}
                    onKeyDown={handleKeyDown}
                    className="outline-none px-3 w-full  md:w-56 max:w-56 placeholder:text-grey-400 bg-transparent"
                    placeholder={t("searching")}
                    autoComplete="off"
                />
                <Button type="submit" size={"icon"} disabled={isLoading}>
                    <SearchNormal size={18} />
                </Button>
            </div>

            {/* Search Results Dropdown */}
            {showResults && (
                <div
                    ref={resultsRef}
                    className="absolute top-full left-0 bg-white shadow rounded-md w-full max-h-50 overflow-y-auto hover-custom-scrollbar border border-grey-100 mt-1"
                >
                    {isLoading ? (
                        <div className="flex w-full h-full items-center justify-center gap-3 p-4 text-center text-grey-400">
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-grey-400"></div>
                            <span className="block">Searching...</span>
                        </div>
                    ) : results.length > 0 ? (
                        <ul className="divide-x divide-y">
                            {results.map((result) => (
                                <li
                                    key={result.museumId}
                                    className={`cursor-pointer transition-colors hover:bg-grey-50`}
                                >
                                    <Link href={`/museum/${result.museumId}`} className="flex w-full h-full px-2 py-1">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-10 h-10">
                                                <SmartImage
                                                    src={result?.logoLink || ""}
                                                    width={40}
                                                    height={40}
                                                    alt={result?.name || ""}
                                                    className="w-full h-full border rounded-md object-cover"
                                                />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium text-grey-900 line-clamp-1">
                                                    {result?.name || ""}
                                                </p>
                                                <span className="inline-block mt-1 px-2 py-0.5 text-xs bg-grey-50 text-grey-600 rounded">
                                                    {result?.museumCategory?.name || "N/A"}
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="p-4 text-center  text-grey-500">
                            No results found for <q>{searchTerm}</q>
                        </div>
                    )}
                </div>
            )}
        </form>
    );
};
