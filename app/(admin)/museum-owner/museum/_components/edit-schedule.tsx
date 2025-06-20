"use client"

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Edit } from "iconsax-reactjs"
import { TimePicker } from "./time-picker"
import { SchedulesProps } from "@/types/schedules"
import { useState } from "react"

// Define the component props type
interface ScheduleMuseumProps {
    schedules: SchedulesProps[];
}

export function EditSchedule({ schedules }: ScheduleMuseumProps) {
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleFormSubmit = () => {
        // Close dialog after successful form submission
        setIsDialogOpen(false);
    };

    const handleCancel = () => {
        // Close dialog when cancel is clicked
        setIsDialogOpen(false);
    };

    return (
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
                <Button size={'sm'} className="px-3 font-normal">
                    <Edit size={16} color="#fff" className="[&>*]:stroke-2 text-p4" />
                    Edit
                </Button>
            </DialogTrigger>
            <DialogContent
                className="max-h-[90vh] overflow-auto sm:max-w-2xl bg-white [&>button]:hidden"
                onPointerDownOutside={(e) => e.preventDefault()}
                onEscapeKeyDown={(e) => e.preventDefault()}
            >
                <DialogHeader>
                    <DialogTitle className="text-center text-grey-900 pb-3">Edit Museum Schedule</DialogTitle>
                </DialogHeader>
                <div className="w-full">
                    <TimePicker 
                        schedules={schedules} 
                        onSubmit={handleFormSubmit}
                        onCancel={handleCancel}
                    />
                </div>
            </DialogContent>
        </Dialog>
    )
}