"use client"

import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import { FC } from "react";
import {useRouter, useSearchParams} from "next/navigation";

export const SelectYear: FC = () => {
    const searchParams = useSearchParams();
    const router = useRouter();

    const yearFilter = searchParams.get("year_filter") || "THIS_YEAR";

    const handleChange = (value: string) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("year_filter", value);
        router.push(`?${params.toString()}`);
    };

    return (
        <Select value={yearFilter} onValueChange={handleChange} name="visitor">
            <SelectTrigger className="w-full !h-10">
                <SelectValue placeholder="This Year" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="THIS_YEAR">
                    This Year
                </SelectItem>
                <SelectItem value="LAST_YEAR">
                    Last Year
                </SelectItem>
            </SelectContent>
        </Select>
    );
}
