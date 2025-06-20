"use client"

import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import { FC } from "react";
import {useRouter, useSearchParams} from "next/navigation";

export const SelectCategory: FC = () => {
    const searchParams = useSearchParams();
    const router = useRouter();

    const reviewType = searchParams.get("review") || "MOST_RECENTLY";

    const handleChange = (value: string) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("review", value);
        router.push(`?${params.toString()}`);
    };

    return (
        <Select value={reviewType} onValueChange={handleChange}>
            <SelectTrigger className="w-50">
                <SelectValue placeholder="Sorted by" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="MOST_RECENTLY">
                    Most Recently
                </SelectItem>
                <SelectItem value="HIGHEST_RATE">
                    Highest Rate
                </SelectItem>
                <SelectItem value="LOWEST_RATE">
                    Lowest Rate
                </SelectItem>
            </SelectContent>
        </Select>
    );
}
