// BookingPopup.tsx (Server Component)
import { Button } from "@/components/ui/button";
import { Ticket2 } from "iconsax-reactjs";
import { FC, ReactNode } from "react";
import { auth } from "@/auth";
import { Permission } from "../permission/permission";
import { BookingPopupClient } from "./booking-popup";

type BookingPopupProps = {
    buttonText?: string;
    buttonIcon?: ReactNode;
    buttonVariant?: "default" | "outline" | "ghost" | "white";
    buttonSize?: "default" | "sm" | "md" | "icon";
    textClassName?: string;
    showDialogIcon?: boolean;
    dialogIconColor?: string;
    museumId?: string | number;
    Foreigner?: string;
    Local?: string;
};

export const BookingPopup: FC<BookingPopupProps> = async ({
    buttonText = "Book now",
    buttonIcon,
    buttonVariant = "outline",
    buttonSize = "sm",
    textClassName = "text-p3",
    showDialogIcon = true,
    dialogIconColor = "#b50000",
    museumId,
    Foreigner,
    Local
}) => {
    const session = await auth();

    // Prepare the trigger button JSX
    const triggerButton = (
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
    );

    // Prepare the dialog header JSX
    const dialogHeader = (
        <>
            {showDialogIcon && (
                <Ticket2 size={28} color={dialogIconColor} />
            )}
            Booking Ticket
        </>
    );

    // If user is not authenticated, show permission dialog
    if (!session?.user) {
        return <Permission triggerButton={triggerButton} />;
    }

    // If user is authenticated, show booking popup
    return (
        <BookingPopupClient
            triggerButton={triggerButton}
            dialogHeader={dialogHeader}
            museumId={museumId?.toString() || ""}
            Foreigner={Foreigner || ""}
            Local={Local || ""}
        />
    );
};
