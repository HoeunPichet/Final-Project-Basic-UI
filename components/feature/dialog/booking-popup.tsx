"use client"
import BookingTicket from "@/app/(website)/(content)/booking/_components/booking-ticket";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog";
import { Ticket2 } from "iconsax-reactjs";
import { FC, ReactNode, useState, useEffect } from "react";
import Image from "next/image";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
// import { SessionManager } from "@/app/(website)/(auth)/_components/login";
import Link from "next/link";

type BookingPopupProps = {
    buttonText?: string;
    buttonIcon?: ReactNode;
    buttonVariant?: "default" | "outline" | "ghost" | "white";
    buttonSize?: "default" | "sm" | "md" | "icon";
    textClassName?: string;
    showDialogIcon?: boolean;
    dialogIconColor?: string;
};

export const BookingPopup: FC<BookingPopupProps> = ({
    buttonText = "Book now",
    buttonIcon,
    buttonVariant = "white",
    buttonSize = "sm",
    textClassName = "text-p3",
    showDialogIcon = true,
    dialogIconColor = "#b50000"
}) => {
    const [open, setOpen] = useState(false);
    const [hasSession, setHasSession] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    // Check session status when component mounts and when dialog opens
    useEffect(() => {
        checkSession();
    }, []);

    useEffect(() => {
        if (open) {
            checkSession();
        }
    }, [open]);

    const checkSession = () => {
        try {
            // const userInfo = SessionManager.getUserInfo() || null;
            
            // Check if user info exists (user has session)
            // setHasSession(!!userInfo);
        } catch (error) {
            console.error("Session check error:", error);
            setHasSession(false);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCloseDialog = () => {
        setOpen(false);
    };

    const renderDialogContent = () => {
        if (isLoading) {
            return (
                <div className="flex justify-center items-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
                </div>
            );
        }

        if (!hasSession) {
            return (
                <div className="text-center py-8">
                    <Image 
                        src="/images/action-pic.png" 
                        width={300} 
                        height={200} 
                        alt="No Permission Illustration" 
                        className="mx-auto mb-4" 
                    />
                    <div className="flex flex-col items-center gap-10">
                    <p className="text-grey-900 text-h5">You have no permission to do this</p>
                    <Link href="/register" className="w-full"><Button size={"md"} className="w-full" >Please to Register</Button></Link>
                    </div>
                </div>
            );
        }

        return <BookingTicket onClose={handleCloseDialog} />;
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant={buttonVariant} size={buttonSize}>
                    {buttonIcon && (
                        <span className="mr-2">
                            {buttonIcon}
                        </span>
                    )}
                    <span className={textClassName}>
                        {buttonText}
                    </span>
                </Button>
            </DialogTrigger>
            <DialogContent
                className="max-w-[800px] sm:max-h-[100vh] overflow-auto hidden-scroll bg-white"
                onPointerDownOutside={(e) => e.preventDefault()}
                onEscapeKeyDown={(e) => e.preventDefault()}
            >
                <DialogHeader>
                    {hasSession && !isLoading ? (
                        <DialogTitle className="text-h5 flex items-center gap-2">
                            {showDialogIcon && (
                                <Ticket2 size={28} color={dialogIconColor} />
                            )}
                            Booking Ticket
                        </DialogTitle>
                    ) : (
                        <VisuallyHidden>
                            <DialogTitle>Access Restricted</DialogTitle>
                        </VisuallyHidden>
                    )}
                </DialogHeader>
                {renderDialogContent()}
            </DialogContent>
        </Dialog>
    );
};