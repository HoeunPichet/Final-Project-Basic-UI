"use client";
import { JSX, useState } from "react";
import { DatePickerDemo } from "../(content)/events/_components/date-picker"; // Adjust path as needed
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";

export default function TestingPage(): JSX.Element {
    const [selectedDate, setSelectedDate] = useState<Date>();

    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-4">
                Hello world this is testing page
            </h1>

            <div className="space-y-6">
                <div>
                    <h2 className="text-lg font-semibold mb-2">
                        Date Picker Demo:
                    </h2>
                    <DatePickerDemo />
                </div>
            </div>
        </div>
    );
}
