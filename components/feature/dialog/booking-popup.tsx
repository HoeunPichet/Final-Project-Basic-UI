"use client"
import BookingTicket from "@/app/(website)/(content)/booking/_components/booking-ticket";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog"; // Import everything from your custom component
import { Ticket2 } from "iconsax-reactjs";
import { FC } from "react";

export const BookingPopup: FC = () => {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="white" size={"sm"}>
                    <span className="text-p3">Book now</span>
                </Button>
            </DialogTrigger>
            <DialogContent className="max-w-[800px] ">
                <DialogHeader>
                    <DialogTitle className="text-h5 flex items-center gap-2">
                        <Ticket2 size={28} color="#b50000" />
                        Booking Ticket 
                    </DialogTitle>
                </DialogHeader>
                <BookingTicket/>
            </DialogContent>
        </Dialog>
    );
};