"use client";

import * as React from "react";
import { addDays, format } from "date-fns";
import { DateRange } from "react-day-picker";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendars } from "./calendar"; // Assuming this is your custom calendar component
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "iconsax-reactjs";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function DatePickerWithRange({
  className,
}: React.HTMLAttributes<HTMLDivElement>) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Initialize date range from query parameters or default to a range
  const initialFrom = searchParams.get("startDate")
    ? new Date(searchParams.get("startDate")!)
    : new Date(2022, 0, 20);
  const initialTo = searchParams.get("endDate")
    ? new Date(searchParams.get("endDate")!)
    : addDays(new Date(2022, 0, 20), 20);

  const [date, setDate] = React.useState<DateRange | undefined>({
    from: initialFrom,
    to: initialTo,
  });

  // Handle date range change and update URL query parameters
  const handleDateChange = (newDate: DateRange | undefined) => {
    setDate(newDate);
    const params = new URLSearchParams(searchParams.toString());

    if (newDate?.from) {
      params.set("startDate", format(newDate.from, "yyyy-MM-dd"));
    } else {
      params.delete("startDate");
    }

    if (newDate?.to) {
      params.set("endDate", format(newDate.to, "yyyy-MM-dd"));
    } else {
      params.delete("endDate");
    }

    // Reset to page 1 when date range changes
    params.delete("page");

    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className={cn("grid gap-2", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={"outlineDate"}
            className={cn(
              "justify-start text-left h-12 p-2 font-normal text-grey-900 border-grey-400",
              !date && "text-muted-foreground"
            )}
          >
            <Calendar size={19} color="#a1a1a1" />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, "LLL dd, y")} -{" "}
                  {format(date.to, "LLL dd, y")}
                </>
              ) : (
                format(date.from, "LLL dd, y")
              )
            ) : (
              <span>Pick a date</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendars
            mode="range"
            defaultMonth={date?.from}
            selected={date}
            onSelect={handleDateChange} // Updated to use custom handler
            numberOfMonths={2}
            captionLayout="dropdown"                                                  
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}