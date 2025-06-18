"use client";

import React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const Showing: React.FC = () => {
    const router = useRouter();
    const searchParams = useSearchParams();

    const handleChange = (value: string) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("size", value); // Update size param
        params.set("page", "1");   // Reset to first page when size changes
        router.push(`?${params.toString()}`);
    };

    const currentSize = searchParams.get("size") || "1";

    return (
        <form className="flex gap-3 items-center">
            <Label htmlFor="showing">Show:</Label>
            <Select onValueChange={handleChange} value={currentSize} name="showing">
                <SelectTrigger className="w-34 !h-10">
                    <SelectValue placeholder="1 rows" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="1">1 rows</SelectItem>
                    <SelectItem value="5">5 rows</SelectItem>
                    <SelectItem value="10">10 rows</SelectItem>
                    <SelectItem value="15">15 rows</SelectItem>
                </SelectContent>
            </Select>
        </form>
    );
};
