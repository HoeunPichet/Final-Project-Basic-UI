"use client";

import * as React from "react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendars } from "@/components/ui/calendar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "iconsax-reactjs";

interface DatePickerProps {
    value?: Date;
    onChange?: (date: Date | undefined) => void;
    placeholder?: string;
    className?: string;
}

export const DatePicker: React.FC<DatePickerProps> = ({
    value,
    onChange,
    placeholder = "Select Date",
    className,
}) => {
    const [date, setDate] = React.useState<Date | undefined>(value);

    // Update internal state when value prop changes
    React.useEffect(() => {
        setDate(value);
    }, [value]);

    const handleDateChange = (selectedDate: Date | undefined) => {
        setDate(selectedDate);
        if (onChange) {
            onChange(selectedDate);
        }
    };

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    variant={"outlineDate"}
                    className={cn(
                        "w-full p-2 justify-start text-left font-normal border-grey-400",
                        !date && "text-muted-foreground",
                        className
                    )}
                >
                    <Calendar size={19} color="#a1a1a1" />
                    {date ? (
                        format(date, "MMMM do, yyyy")
                    ) : (
                        <span>{placeholder}</span>
                    )}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
                <Calendars
                    mode="single"
                    selected={date}
                    onSelect={handleDateChange}
                    initialFocus
                    className="w-[300px] sm:w-auto"
                />
            </PopoverContent>
        </Popover>
    );
};
