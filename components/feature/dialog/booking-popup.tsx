// BookingPopupClient.tsx (Client Component)
"use client"
import { authWebillAction } from "@/action/webill/auth-webill-action";
import { webillAction } from "@/action/webill/booking-payment-action";
import BookingTicket from "@/app/(website)/(content)/booking/_components/booking-ticket";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog";
import { AlertCircle } from "lucide-react";
import { FC, ReactNode, useState } from "react";
import { toast } from "sonner";

type BookingPopupClientProps = {
    triggerButton: ReactNode;
    dialogHeader: ReactNode;
    museumId: string | number;
    Local: string;
    Foreigner: string;
};

export const BookingPopupClient: FC<BookingPopupClientProps> = ({
    triggerButton,
    dialogHeader,
    museumId,
    Local,
    Foreigner,

}) => {
    const [open, setOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [token, setToken] = useState<string | null>(null);

    const handleCloseDialog = () => {
        setOpen(false);
        // Reset token when dialog closes
        setToken(null);
    };

    // Function to call the server action
    const handleWebillPayment = async () => {
        try {
            setIsLoading(true);
            const result = await webillAction({
                museumId: museumId.toString()
            });


            const tokenWebill = await authWebillAction({
                client_id: result?.payload?.clientId,
                client_secret: result?.payload?.clientSecret
            });
        
            const accessToken = tokenWebill?.data?.access_token || "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJidW5hdGhwaGVuZzQ1QGdtYWlsLmNvbSIsInVzZXJJZCI6ImEyYTgyMTA3LWEyMzItNDA2Mi1iYzRlLTk0MDI0ZjZkZTU5ZCIsInJvbGVzIjpbIlJPTEVfTVVTRVVNX09XTkVSIl0sImlhdCI6MTc1MTU5NTU0NiwiZXhwIjoxNzUxNjgxOTQ2fQ.8vK0dJddZqzoAaOh_SZckZTrRxO8ebSGhVdDQz203g4";
            if (accessToken) {
                setToken(accessToken);
            } else {
                return;
            }

        } catch (error) {
            toast.error("Payment failed. Please try again.");
            console.error("Payment error:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild onClick={handleWebillPayment}>
                {triggerButton}
            </DialogTrigger>
            <DialogContent
                className="w-[95vw] max-w-[800px] h-[90vh] max-h-[800px] sm:h-auto sm:max-h-[90vh] overflow-auto hidden-scroll bg-white mx-auto my-4 sm:my-8 p-4 sm:p-6"
                onPointerDownOutside={(e) => e.preventDefault()}
                onEscapeKeyDown={(e) => e.preventDefault()}
            >
                <DialogHeader className="mb-4 sm:mb-6">
                    <DialogTitle className="text-lg sm:text-xl md:text-2xl flex items-center gap-2 break-words">
                        {dialogHeader}
                    </DialogTitle>
                </DialogHeader>
                {isLoading ? (
                    <div className="flex flex-col justify-center items-center p-8 sm:p-12 md:p-20 gap-3 min-h-[200px] sm:min-h-[300px]">
                        <div className="animate-spin rounded-full h-6 w-6 sm:h-8 sm:w-8 border-b-2 border-grey-800"></div>
                        <p className="text-sm sm:text-base text-grey-800">Checking...</p>
                    </div>
                ) : token ? (
                    <div className="h-full overflow-auto">
                        <BookingTicket
                            onClose={handleCloseDialog}
                            museumId={museumId}
                            Foreigner={Foreigner}
                            Local={Local}
                            token={token}
                        />
                    </div>
                ) : (
                    <div className="flex justify-center items-center  sm:p-6 md:p-6 min-h-[200px] sm:min-h-[300px]">
                        {/* Modal Content */}
                        <div className="text-center space-y-3 sm:space-y-4 w-full max-w-md">
                            <div className="flex justify-center mb-3 sm:mb-4">
                                <AlertCircle size={48} className="sm:w-16 sm:h-16 text-yellow" />
                            </div>

                            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-grey-900 px-2">
                                Booking Unavailable
                            </h2>

                            <p className="text-sm sm:text-base text-grey-600 px-2 leading-relaxed">
                                We apologize, but ticket booking is not currently available.
                                Please check back later or contact the museum directly for more information.
                            </p>

                            <div className="flex justify-center space-x-3 sm:space-x-4 pt-3 sm:pt-4">
                                <Button 
                                    size={"sm"} 
                                    className="px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base"
                                    onClick={() => setOpen(false)}
                                >
                                    Understood
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
};
