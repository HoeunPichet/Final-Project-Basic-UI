"use client"

import { DatePicker } from '@/components/ui/date-picker';
import { formatDate } from '@/utils/format';
import { useTranslations } from 'next-intl';
import { useRouter, useSearchParams } from 'next/navigation';
import React from 'react';

interface FilterEventProps {
    filterKey: "ongoing-date" | "upcoming-date";
    dateValue?: string;
}

// Type guard to check if object has target property
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const hasTarget = (obj: any): obj is { target: { value?: string } } => {
    return obj && typeof obj === 'object' && 'target' in obj && obj.target && typeof obj.target === 'object';
};

export const FilterEvent: React.FC<FilterEventProps> = ({ filterKey, dateValue }) => {
    const t = useTranslations("eventPage")
    const router = useRouter();
    const searchParams = useSearchParams();

    const handleDateChange = (date: Date | string | null | undefined) => {
        let formattedDate = "";

        // Handle different possible date formats
        if (date instanceof Date) {
            formattedDate = formatDate(date.toISOString());
        } else if (typeof date === 'string' && date) {
            formattedDate = formatDate(date);
        } else if (hasTarget(date)) {
            // Handle event-like objects with proper type checking
            formattedDate = date.target.value ? formatDate(date.target.value) : "";
        }

        const params = new URLSearchParams(searchParams.toString());

        if (formattedDate) {
            params.set(filterKey, formattedDate);
        } else {
            params.delete(filterKey);
        }

        // Reset pagination when filter changes
        if (filterKey === "ongoing-date") params.delete("ongoing-page");
        if (filterKey === "upcoming-date") params.delete("upcoming-page");

        router.replace(`?${params.toString()}`, { scroll: false });
    };

    return (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h6 className="text-s2 text-grey-900">{t("filter")}</h6>
            <DatePicker
                className="w-full sm:w-sm"
                value={dateValue || ""}
                onChange={handleDateChange}
            />
        </div>
    );
};
