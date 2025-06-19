"use client";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { MuseumCategoryProps } from "@/types/museum";
import { useRouter, useSearchParams } from "next/navigation";

type CategorySelectProps = {
    categories: MuseumCategoryProps[];
    currentCategory: string;
};

export const CategorySelect = ({ categories, currentCategory }: CategorySelectProps) => {
    const router = useRouter();
    const searchParams = useSearchParams();

    const handleCategoryChange = (value: string) => {
        const params = new URLSearchParams(searchParams.toString());
        
        if (value === "-1") {
            params.delete("category");
        } else {
            params.set("category", value);
        }
        
        // Reset to first page when changing category
        params.set("page", "1");
        
        router.push(`?${params.toString()}`);
    };

    return (
        <Select 
            value={currentCategory} 
            onValueChange={handleCategoryChange}
        >
            <SelectTrigger className="w-60">
                <SelectValue placeholder="All categories" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="-1">All categories</SelectItem>
                {categories.map((cat) => (
                    <SelectItem 
                        key={cat.museumCategoryId ?? ""} 
                        value={cat.museumCategoryId ?? ""}
                    >
                        {cat.name}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
};