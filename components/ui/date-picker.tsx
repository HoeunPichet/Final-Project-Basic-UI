"use client"
 
import * as React from "react"
import { format } from "date-fns"

 
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendars } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Calendar } from "iconsax-reactjs"


export const DatePicker: React.FC = () => {
      const [date, setDate] = React.useState<Date>()

   return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant={"outlineDate"}
          className={cn(
            "w-full p-2 justify-start text-left font-normal border-grey-400",
            !date && "text-muted-foreground"
          )}
        >
          <Calendar size={19} color="#a1a1a1"/>
          {date ? format(date, "PPP") : <span>mm/dd/yy</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendars
          mode="single" 
          selected={date}
          onSelect={setDate}
          initialFocus
          className="w-[300px] sm:w-auto"
        />
      </PopoverContent>
    </Popover>
   );
};